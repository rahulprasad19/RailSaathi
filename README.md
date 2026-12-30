# RailSaathi

**Technology that understands you.**

Most train-booking apps assume everyone is comfortable with tiny text, crowded menus, and fast taps. For a lot of older adults (60+), that makes something simple feel stressful.

**RailSaathi** is my attempt to make it feel calmer — more like talking to a patient, helpful travel companion than fighting a complicated app. I built it as a working prototype for **The Bigger Journey (TBJ), Mission 2028 – Round 1**, now upgraded with a secure **Google Gemini AI** backend using Python Flask.

> **Heads up:** This is a demo prototype with local sample train data. It doesn't connect to live Indian Railways availability, live tracking, platform updates, take payments, or book real tickets.

---

## How it works (just 3 screens + AI companion)

I kept the booking flow strictly to three screens so nobody gets lost:

1. **Welcome & Search**  
   A warm greeting, a big **"Speak Your Journey"** mic button (plus smaller mics next to each station box), **From** and **To** fields with a dropdown arrow that always shows every city, a **Swap** button, quick-tap popular routes, and easy **Today / Tomorrow / Day After** date buttons.

2. **Choose a Train**  
   At most **3 sample trains** at a time — no endless scrolling. One comfortable option is marked **Recommended for You**, and each card has a **Hear Details** button if you'd rather listen than read.

3. **Confirm, Demo Ticket & Your Journey Buddy**  
   Type or speak the passenger's name, pick the number of travellers (`−` / `+`), and tap **Confirm My Ticket**. Before confirming, RailSaathi reads the details aloud so you can double-check calmly. Once confirmed, it generates a printable **demo prototype ticket** (`RS-2026-XXXXX`) saved in `localStorage` and loads **Your Journey Buddy** — a calm, personalised preparation guide with a checkable checklist and audio readout.

---

## RailSaathi AI – Your Personal Travel Companion

- **Floating AI chat button** available on every screen, with rounded high-contrast chat bubbles, loading dots, suggested questions, **Read Aloud** on every reply, **Stop** speech button, and **Clear Conversation**.
- **Voice-first, never forced:** Asks permission before starting the microphone, shows a clear listening state, lets you stop anytime, and always works with typing too.
- **English, Hindi & Assamese:** Choose your AI reply/voice language inside the chat panel (`en`, `hi`, `as` where supported by your browser).
- **Safe booking assistance:** Understands stations, dates, and preferences, then shows a one-tap permission button before updating the form or selecting a demo train. It never invents trains or confirms a booking without you.
- **Your Journey Buddy:** After a demo booking is confirmed, generates a simple preparation guide (before leaving home, documents, station guidance, senior comfort tips, and a checklist) without sending personal info like passenger name to Gemini.
- **Privacy & security:** Your `GEMINI_API_KEY` stays strictly on the Flask server inside `.env` — never in frontend JavaScript. The backend includes input validation, rate limiting, timeouts, and never stores conversations.

---

## Files in this project

- `index.html` — the 3-screen layout, Journey Buddy section, and RailSaathi AI chat panel
- `style.css` — warm cream, navy, teal, and soft orange design system + print styles
- `script.js` — voice input/output, city dropdowns, sample trains, No Fear Mode, AI chat & Journey Buddy UI
- `app.py` — Flask server using the official `google-genai` SDK (`/api/health`, `/api/chat`, `/api/journey-buddy`)
- `requirements.txt` — Python dependencies (`flask`, `google-genai`, `python-dotenv`)
- `.env.example` — template for your environment variables (copy to `.env`)

---

## Getting a Gemini API key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey) and sign in with your Google account.
2. Click **Create API key** and copy the key.
3. In the `RailSaathi` folder, make a copy of `.env.example` and name it `.env`.
4. Paste your key inside `.env`:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
5. Keep `.env` private — it is already listed in `.gitignore`.

---

## Running it locally

1. Install the Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Start the Flask server:
   ```bash
   python app.py
   ```
3. Open **http://localhost:5000** in **Chrome** or **Edge** (best Web Speech API support).

> Even without a Gemini API key, the entire 3-screen demo booking flow, No Fear Mode, voice search, and fallback Helper Mode + Journey Buddy checklist still work.

---

## Deploying

- **Frontend-only static preview:** You can still drop `index.html`, `style.css`, and `script.js` on GitHub Pages or Netlify Drop (the app will run in offline Helper Mode without the Flask backend).
- **Full AI version:** Deploy the Flask app (`app.py` + `requirements.txt` + static files) to a Python host such as **Render**, **Railway**, or **PythonAnywhere**, and set `GEMINI_API_KEY` as a secret environment variable in the host's dashboard.
