"""
RailSaathi Backend – Secure Google Gemini AI Integration (Flask)
Uses the official Google Gen AI SDK (`google-genai`).
Never exposes GEMINI_API_KEY to the frontend.
"""

from __future__ import annotations

import json
import os
import time
from collections import defaultdict, deque
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from google import genai
from google.genai import types

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"

# Simple in-memory rate limiter (no external DB needed)
RATE_LIMIT_WINDOW_SEC = 60
RATE_LIMIT_MAX_REQUESTS = 20
_request_log: dict[str, deque[float]] = defaultdict(deque)

ALLOWED_LANGUAGES = {
    "en": "English",
    "hi": "Hindi (Devanagari script)",
    "as": "Assamese (Bengali-Assamese script)",
}

ALLOWED_ACTION_TYPES = {"none", "fill_search", "search_trains", "select_train"}
MAX_MESSAGE_CHARS = 600
MAX_HISTORY_TURNS = 8
API_TIMEOUT_MS = 25000

app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")

_gemini_client: genai.Client | None = None
if GEMINI_API_KEY and GEMINI_API_KEY != "your_gemini_api_key_here":
    _gemini_client = genai.Client(
        api_key=GEMINI_API_KEY,
        http_options=types.HttpOptions(timeout=API_TIMEOUT_MS),
    )


def _is_ai_configured() -> bool:
    return _gemini_client is not None


def _get_client_ip() -> str:
    forwarded = request.headers.get("X-Forwarded-For", "").split(",")[0].strip()
    return forwarded or request.remote_addr or "local"


def _check_rate_limit(ip: str) -> bool:
    now = time.time()
    bucket = _request_log[ip]
    while bucket and now - bucket[0] > RATE_LIMIT_WINDOW_SEC:
        bucket.popleft()
    if len(bucket) >= RATE_LIMIT_MAX_REQUESTS:
        return False
    bucket.append(now)
    return True


def _clean_text(value: Any, max_len: int = 200) -> str:
    if not isinstance(value, str):
        return ""
    return " ".join(value.strip().split())[:max_len]


def _sanitize_context(raw: Any) -> dict[str, Any]:
    """Whitelist only non-sensitive booking context. Never forward PII."""
    if not isinstance(raw, dict):
        return {"screen": 1, "showingTicket": False}

    safe_trains: list[dict[str, Any]] = []
    raw_trains = raw.get("availableTrains", [])
    if isinstance(raw_trains, list):
        for tr in raw_trains[:3]:
            if not isinstance(tr, dict):
                continue
            safe_trains.append(
                {
                    "id": _clean_text(tr.get("id"), 20),
                    "name": _clean_text(tr.get("name"), 80),
                    "number": _clean_text(tr.get("number"), 20),
                    "depTime": _clean_text(tr.get("depTime"), 25),
                    "arrTime": _clean_text(tr.get("arrTime"), 25),
                    "duration": _clean_text(tr.get("duration"), 25),
                    "fare": tr.get("fare") if isinstance(tr.get("fare"), (int, float)) else None,
                    "recommended": bool(tr.get("recommended")),
                }
            )

    selected_raw = raw.get("selectedTrain")
    selected_safe = None
    if isinstance(selected_raw, dict):
        selected_safe = {
            "id": _clean_text(selected_raw.get("id"), 20),
            "name": _clean_text(selected_raw.get("name"), 80),
            "number": _clean_text(selected_raw.get("number"), 20),
            "depTime": _clean_text(selected_raw.get("depTime"), 25),
            "arrTime": _clean_text(selected_raw.get("arrTime"), 25),
            "duration": _clean_text(selected_raw.get("duration"), 25),
            "fare": selected_raw.get("fare") if isinstance(selected_raw.get("fare"), (int, float)) else None,
        }

    travellers = raw.get("travellers", 1)
    if not isinstance(travellers, int) or travellers < 1 or travellers > 4:
        travellers = 1

    screen = raw.get("screen", 1)
    if screen not in (1, 2, 3):
        screen = 1

    return {
        "screen": screen,
        "showingTicket": bool(raw.get("showingTicket")),
        "from": _clean_text(raw.get("from"), 60),
        "to": _clean_text(raw.get("to"), 60),
        "date": _clean_text(raw.get("date"), 20),
        "todayDate": _clean_text(raw.get("todayDate"), 20),
        "tomorrowDate": _clean_text(raw.get("tomorrowDate"), 20),
        "dayAfterDate": _clean_text(raw.get("dayAfterDate"), 20),
        "availableTrains": safe_trains,
        "selectedTrain": selected_safe,
        "travellers": travellers,
    }


def _sanitize_history(raw: Any) -> list[dict[str, str]]:
    if not isinstance(raw, list):
        return []
    safe_history: list[dict[str, str]] = []
    for item in raw[-MAX_HISTORY_TURNS:]:
        if not isinstance(item, dict):
            continue
        role = "assistant" if item.get("role") == "assistant" else "user"
        text = _clean_text(item.get("text"), 400)
        if text:
            safe_history.append({"role": role, "text": text})
    return safe_history


def _safe_json_loads(text: str) -> dict[str, Any] | None:
    if not text:
        return None
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.strip("`")
        if cleaned.startswith("json"):
            cleaned = cleaned[4:].strip()
    try:
        parsed = json.loads(cleaned)
        return parsed if isinstance(parsed, dict) else None
    except json.JSONDecodeError:
        return None


def _friendly_missing_key_reply(lang: str) -> str:
    if lang == "hi":
        return (
            "रेलसाथी AI अभी सेटअप नहीं है क्योंकि सर्वर पर GEMINI_API_KEY नहीं मिली। "
            "चिंता न करें — आप स्क्रीन के बड़े बटन और 'मदद चाहिए?' से आसानी से डेमो टिकट बना सकते हैं।"
        )
    if lang == "as":
        return (
            "ৰেলসাথী AI এতিয়াও ছেটআপ কৰা হোৱা নাই কাৰণ GEMINI_API_KEY পোৱা নগ'ল। "
            "চিন্তা নকৰিব — আপুনি স্ক্ৰীণৰ ডাঙৰ বুটাম আৰু 'সহায়' ব্যৱহাৰ কৰি সহজে ডেমো টিকট বুক কৰিব পাৰিব।"
        )
    return (
        "RailSaathi AI is not connected yet because GEMINI_API_KEY is missing on the server. "
        "No worries — you can still use the big buttons and 'I Need Help' anytime to complete the demo booking."
    )


def _fallback_journey_buddy(journey: dict[str, Any], lang: str) -> dict[str, Any]:
    dep = journey.get("depTime", "")
    frm = journey.get("fromStation", "")
    to = journey.get("toStation", "")
    train = f"{journey.get('trainName', '')} ({journey.get('trainNumber', '')})".strip()

    if lang == "hi":
        return {
            "greeting": f"{frm} से {to} की आपकी डेमो यात्रा की शुभकामनाएँ! तैयारी के लिए यह सरल गाइड देखें।",
            "before_leaving": [
                "घर से निकलने से कम से कम 1.5 घंटे पहले तैयार हो जाएं।",
                f"ट्रेन का नाम और नंबर एक बार फिर देख लें: {train}।",
                "अपनी रोज़ की दवाइयाँ, पानी की बोतल और हल्का नाश्ता साथ रखें।"
            ],
            "documents": [
                "अपना असली सरकारी पहचान पत्र (आधार कार्ड, वोटर आईडी या पैन कार्ड) साथ रखें।",
                "इस डेमो टिकट का प्रिंट या फोन में फोटो रखें (यह केवल अभ्यास के लिए है)।",
                "परिवार के किसी सदस्य का फोन नंबर कागज़ पर लिखकर पर्स में रखें।"
            ],
            "station_guidance": [
                f"{frm} स्टेशन पर प्रस्थान ({dep}) से 45–60 मिनट पहले पहुँचने की कोशिश करें।",
                "स्टेशन के डिस्प्ले बोर्ड पर ट्रेन नंबर देखकर प्लेटफॉर्म की जांच करें।",
                "जरूरत हो तो बैटरी कार या व्हीलचेयर सहायता काउंटर पर पूछें।"
            ],
            "senior_tips": [
                "आरामदायक जूते और हल्के कपड़े पहनें।",
                "भारी सामान के बजाय एक छोटा पहिये वाला बैग लें।",
                "जल्दबाज़ी न करें — जरूरत पड़ने पर स्टेशन स्टाफ से मदद लें।"
            ],
            "checklist": [
                "पहचान पत्र और डेमो टिकट",
                "रोज़ की दवाइयाँ और चश्मा",
                "पानी की बोतल और थोड़ा नाश्ता",
                "फोन चार्जर और पावर बैंक",
                "आपातकालीन फोन नंबर की पर्ची"
            ]
        }

    return {
        "greeting": f"Wishing you a calm, comfortable journey from {frm} to {to}! Here is your simple preparation guide.",
        "before_leaving": [
            f"Keep your train details handy: {train}.",
            "Start getting ready early so you do not have to rush.",
            "Pack your daily medicines, spectacles, water bottle, and a light snack."
        ],
        "documents": [
            "Carry one original photo ID (Aadhaar Card, Voter ID, or Passport).",
            "Keep a printed copy or screenshot of your ticket (this one is a demo practice ticket).",
            "Write a family member's phone number on a small paper slip in your pocket."
        ],
        "station_guidance": [
            f"Try to reach {frm} station about 45–60 minutes before {dep}.",
            "Check the station announcement or display board for your exact platform and coach position.",
            "Ask at the 'May I Help You' desk if you need a wheelchair, battery car, or porter."
        ],
        "senior_tips": [
            "Wear comfortable shoes and easy-to-move-in clothing.",
            "Keep your ID and water in an easy-to-reach side pocket.",
            "Take your time while boarding — ask railway staff if you need a hand."
        ],
        "checklist": [
            "Photo ID card and ticket copy",
            "Daily medicines and spectacles",
            "Water bottle and light snacks",
            "Phone charger and full battery",
            "Emergency family contact note"
        ]
    }


def _validate_suggested_action(action: Any, context: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(action, dict):
        return {"type": "none"}

    action_type = action.get("type", "none")
    if action_type not in ALLOWED_ACTION_TYPES:
        return {"type": "none"}

    if action_type == "none":
        return {"type": "none"}

    if action_type in ("fill_search", "search_trains"):
        return {
            "type": action_type,
            "from": _clean_text(action.get("from"), 60),
            "to": _clean_text(action.get("to"), 60),
            "date": _clean_text(action.get("date"), 20),
            "confirmation_label": _clean_text(action.get("confirmation_label"), 80),
        }

    if action_type == "select_train":
        requested_id = _clean_text(action.get("train_id"), 20)
        valid_ids = {t["id"] for t in context.get("availableTrains", []) if t.get("id")}
        if requested_id not in valid_ids:
            return {"type": "none"}
        return {
            "type": "select_train",
            "train_id": requested_id,
            "confirmation_label": _clean_text(action.get("confirmation_label"), 80),
        }

    return {"type": "none"}


# ---------------------------------------------------------------------
# Routes: Static Frontend + Secure API Endpoints
# ---------------------------------------------------------------------
@app.route("/")
def serve_index():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify(
        {
            "ok": True,
            "aiConfigured": _is_ai_configured(),
            "model": GEMINI_MODEL,
        }
    )


@app.route("/api/chat", methods=["POST"])
def chat():
    if not _check_rate_limit(_get_client_ip()):
        return (
            jsonify(
                {
                    "reply": "You are sending messages very quickly. Please wait a few seconds and try again.",
                    "suggested_action": {"type": "none"},
                }
            ),
            429,
        )

    payload = request.get_json(silent=True) or {}
    user_message = _clean_text(payload.get("message"), MAX_MESSAGE_CHARS)
    if not user_message:
        return jsonify({"error": "Please type or speak a short question."}), 400

    lang = payload.get("language", "en")
    if lang not in ALLOWED_LANGUAGES:
        lang = "en"
    lang_name = ALLOWED_LANGUAGES[lang]

    context = _sanitize_context(payload.get("context"))
    history = _sanitize_history(payload.get("history"))

    if not _is_ai_configured():
        return jsonify(
            {
                "reply": _friendly_missing_key_reply(lang),
                "suggested_action": {"type": "none"},
                "aiConfigured": False,
            }
        )

    system_instruction = f"""
You are "RailSaathi AI – Your Personal Travel Companion", a patient, warm, reassuring assistant for elderly railway passengers aged 60+.

LANGUAGE:
- Respond ONLY in {lang_name}.

STYLE:
- Use short, simple, everyday sentences (usually 2 to 4 short sentences).
- Avoid technical jargon. Explain one step at a time.
- Never overwhelm the user. Be respectful, calm, and encouraging.

HONESTY & SAFETY RULES:
- This website is a DEMO prototype using local sample trains. It does NOT have live Indian Railways availability, live tracking, platform updates, or real ticket booking.
- NEVER invent train names, numbers, timings, seat availability, or fares. Only reference trains present in `context.availableTrains` or `context.selectedTrain`.
- NEVER claim a booking is confirmed unless `context.showingTicket` is true.
- NEVER confirm a booking automatically. Always let the user tap the website's own button.
- Ask clarifying questions when source, destination, or travel date is missing.

BOOKING ASSISTANCE ACTIONS:
Return a single JSON object matching this exact structure:
{{
  "reply": "your warm, concise response",
  "suggested_action": {{
    "type": "none" | "fill_search" | "search_trains" | "select_train",
    "from": "station name if user mentioned it, else empty string",
    "to": "station name if user mentioned it, else empty string",
    "date": "YYYY-MM-DD if user said today/tomorrow/day after/specific date using context dates, else empty string",
    "train_id": "id strictly from context.availableTrains if user asks to pick one, else empty string",
    "confirmation_label": "short friendly button text asking user permission to apply this action"
  }}
}}

When to use suggested_action:
- If the user mentions source/destination/date (even partial), use `fill_search` so the user can tap once to fill the form with their permission.
- If source, destination, AND date are all known, you may use `search_trains` to offer a one-tap button to show the 3 demo trains.
- If on Screen 2 and the user chooses a specific train (like "recommended", "morning train", "first one"), use `select_train` with the exact `id` from `context.availableTrains`.
- Otherwise use `type: "none"`.
"""

    prompt_payload = {
        "current_screen_context": context,
        "recent_conversation": history,
        "user_message": user_message,
    }

    try:
        response = _gemini_client.models.generate_content(
            model=GEMINI_MODEL,
            contents=json.dumps(prompt_payload, ensure_ascii=False),
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                temperature=0.4,
                max_output_tokens=450,
                response_mime_type="application/json",
            ),
        )
        parsed = _safe_json_loads(response.text or "")
        if not parsed:
            reply_text = _clean_text(response.text or "", 500) or (
                "I am here to help. Could you please say that in one short sentence?"
            )
            return jsonify(
                {
                    "reply": reply_text,
                    "suggested_action": {"type": "none"},
                    "aiConfigured": True,
                }
            )

        reply = _clean_text(parsed.get("reply"), 700)
        if not reply:
            reply = "I am here to help! Please tell me where you would like to travel."

        action = _validate_suggested_action(parsed.get("suggested_action"), context)
        return jsonify(
            {
                "reply": reply,
                "suggested_action": action,
                "aiConfigured": True,
            }
        )

    except Exception as exc:
        app.logger.warning("Gemini chat error: %s", type(exc).__name__)
        fallback = (
            "माफ़ कीजिए, मैं अभी जवाब नहीं दे पा रहा हूँ। कृपया थोड़ी देर में दोबारा कोशिश करें या स्क्रीन के बटन का उपयोग करें।"
            if lang == "hi"
            else "I am having a little trouble connecting right now. No worries — please try again in a moment, or use the big buttons on the screen."
        )
        return (
            jsonify(
                {
                    "reply": fallback,
                    "suggested_action": {"type": "none"},
                    "error": True,
                }
            ),
            502,
        )


@app.route("/api/journey-buddy", methods=["POST"])
def journey_buddy():
    if not _check_rate_limit(_get_client_ip()):
        return jsonify({"error": "Please wait a few seconds and try again."}), 429

    payload = request.get_json(silent=True) or {}
    lang = payload.get("language", "en")
    if lang not in ALLOWED_LANGUAGES:
        lang = "en"
    lang_name = ALLOWED_LANGUAGES[lang]

    # Do NOT send passenger name, phone number, or personal identifiers to Gemini
    journey = {
        "trainName": _clean_text(payload.get("trainName"), 80),
        "trainNumber": _clean_text(payload.get("trainNumber"), 20),
        "fromStation": _clean_text(payload.get("fromStation"), 60),
        "toStation": _clean_text(payload.get("toStation"), 60),
        "depTime": _clean_text(payload.get("depTime"), 25),
        "arrTime": _clean_text(payload.get("arrTime"), 25),
        "duration": _clean_text(payload.get("duration"), 25),
        "date": _clean_text(payload.get("date"), 30),
        "travellers": payload.get("travellers") if isinstance(payload.get("travellers"), int) else 1,
    }

    if not journey["fromStation"] or not journey["toStation"]:
        return jsonify({"error": "Journey details are incomplete."}), 400

    if not _is_ai_configured():
        return jsonify(
            {
                "guide": _fallback_journey_buddy(journey, lang),
                "source": "offline_fallback",
            }
        )

    system_instruction = f"""
You are "Your Journey Buddy" inside RailSaathi, helping an elderly passenger (60+) prepare calmly for a train journey.
Respond ONLY in {lang_name}.
Keep every bullet very short (one simple sentence), practical, and warm.
Do NOT pretend to provide live train tracking, exact platform numbers, or real-time railway alerts.
Remember this is a DEMO booking practice ticket, so remind them gently to check real station boards on a real trip.

Return ONLY valid JSON with these exact keys:
{{
  "greeting": "1 warm sentence",
  "before_leaving": ["3 short items"],
  "documents": ["3 short items"],
  "station_guidance": ["3 short items"],
  "senior_tips": ["3 short items"],
  "checklist": ["5 short checkable items"]
}}
"""

    try:
        response = _gemini_client.models.generate_content(
            model=GEMINI_MODEL,
            contents=json.dumps(journey, ensure_ascii=False),
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                temperature=0.45,
                max_output_tokens=700,
                response_mime_type="application/json",
            ),
        )
        parsed = _safe_json_loads(response.text or "")
        if not parsed or not isinstance(parsed.get("checklist"), list):
            return jsonify(
                {
                    "guide": _fallback_journey_buddy(journey, lang),
                    "source": "offline_fallback",
                }
            )

        def clean_list(key: str, max_items: int = 6) -> list[str]:
            items = parsed.get(key, [])
            if not isinstance(items, list):
                return []
            return [_clean_text(i, 180) for i in items[:max_items] if _clean_text(i, 180)]

        guide = {
            "greeting": _clean_text(parsed.get("greeting"), 240),
            "before_leaving": clean_list("before_leaving", 4),
            "documents": clean_list("documents", 4),
            "station_guidance": clean_list("station_guidance", 4),
            "senior_tips": clean_list("senior_tips", 4),
            "checklist": clean_list("checklist", 6),
        }
        return jsonify({"guide": guide, "source": "gemini"})

    except Exception as exc:
        app.logger.warning("Gemini Journey Buddy error: %s", type(exc).__name__)
        return jsonify(
            {
                "guide": _fallback_journey_buddy(journey, lang),
                "source": "offline_fallback",
            }
        )


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "0") == "1"
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=debug_mode)
