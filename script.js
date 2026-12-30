/* =====================================================================
   RailSaathi – Voice-First, Senior-Friendly Train Booking Assistant
   Pure Vanilla JavaScript (No Paid APIs, No External Frameworks)
   ===================================================================== */

(function () {
  "use strict";

  /* -------------------------------------------------------------------
     1. Translations (English, Hindi, and ready-to-fill Assamese slot)
     ------------------------------------------------------------------- */
  const TRANSLATIONS = {
    en: {
      speechLang: "en-IN",
      skipToContent: "Skip to main content",
      appName: "RailSaathi",
      tagline: "Technology that understands you.",
      largeText: "Large Text",
      needHelpShort: "I Need Help",
      step1Label: "Search",
      step2Label: "Choose Train",
      step3Label: "Confirm Ticket",
      prototypeBanner: "Demo Prototype: Sample train data only. No real tickets are booked or charged.",

      // Screen 1
      greeting: "Namaste! Where would you like to travel today?",
      greetingSub: "Tell us where you are starting from and where you want to go. You can type or simply speak.",
      listenGreeting: "Hear This Page",
      speakJourneyBtn: "Speak Your Journey",
      speakJourneyHint: "Tap and say: “From Guwahati to New Delhi”",
      fromLabel: "From (Starting Station)",
      fromPlaceholder: "e.g., Guwahati",
      micFromAria: "Speak starting station",
      toLabel: "To (Destination Station)",
      toPlaceholder: "e.g., New Delhi",
      micToAria: "Speak destination station",
      swapStations: "Swap",
      popularStations: "Popular routes:",
      dateLabel: "When do you want to travel?",
      today: "Today",
      tomorrow: "Tomorrow",
      dayAfter: "Day After",
      findMyTrain: "Find My Train",
      needHelpBtn: "Need Help?",
      savedTicketFound: "You have a saved demo ticket from earlier.",
      viewSavedTicket: "View My Ticket",

      // Screen 2
      backToSearch: "Back to Search",
      hearAllTrains: "Hear All 3 Trains",
      chooseTrainTitle: "Choose a comfortable train",
      sampleTrainNote: "Showing 3 simple sample options (not live railway availability).",
      recommendedBadge: "Recommended for You",
      trainNumberPrefix: "Train No.",
      seatsAvailable: "Seats Available",
      fewSeatsLeft: "Few Seats Left",
      sampleFareLabel: "Sample Fare (per person)",
      hearThisTrain: "Hear Details",
      chooseThisTrain: "Choose This Train",
      confusedPrompt: "Not sure which train to pick?",

      // Screen 3
      backToTrains: "Back to Trains",
      hearSummaryBtn: "Read Details Aloud",
      confirmTitle: "Almost done! Check your details",
      confirmSub: "Enter your name below. We will read your booking details aloud before confirming.",
      passengerDetails: "Passenger Details",
      passengerNameLabel: "Passenger Full Name",
      passengerNamePlaceholder: "Enter your full name",
      micNameAria: "Speak your name",
      passengerNameHint: "Example: Rajesh Sharma or Sunita Devi",
      travellersLabel: "Number of Travellers",
      prototypeInlineTitle: "Prototype Notice:",
      prototypeInlineBody: "This creates a practice ticket only. No money is charged and no real railway seat is reserved.",
      bookingSummary: "Booking Summary",
      summaryTrain: "Train",
      summaryDate: "Journey Date",
      summaryFrom: "Departure",
      summaryTo: "Arrival",
      summaryDuration: "Duration",
      summaryTravellers: "Travellers",
      summaryTotalFare: "Total Sample Fare",
      confirmMyTicket: "Confirm My Ticket",

      // Pre-confirm modal
      finalCheckTitle: "Please check your details",
      finalCheckSub: "We are reading your booking aloud so you can be completely sure.",
      finalConfirmYes: "Yes, Confirm My Ticket",
      finalConfirmCancel: "Wait, Let Me Change",

      // Ticket success
      successHeadline: "Wonderful! Your journey details are ready.",
      successSub: "Your sample ticket is saved on this device. You can listen to it or print it anytime.",
      demoTicketBadge: "DEMO PROTOTYPE TICKET",
      bookingIdLabel: "Demo Booking ID",
      passengerLabel: "Passenger",
      statusLabel: "Status",
      statusConfirmed: "Demo Confirmed (Practice)",
      disclaimerTitle: "Important:",
      disclaimerBody: "This is a prototype demonstration ticket only and NOT a real Indian Railways reservation.",
      hearTicketBtn: "Hear Ticket Details",
      printTicketBtn: "Print / Save Ticket",
      planAnotherBtn: "Plan Another Journey",

      footerText: "RailSaathi · Built for accessibility and confidence · TBJ Mission 2028 Round 1 Prototype",

      // Help modal (No Fear Mode)
      helpModalTitle: "No worries, I am here to help!",
      helpReassurance: "Take your time. You cannot break anything here, and no real money is ever charged.",
      readHelpBtn: "Read Help Aloud",
      okayUnderstandBtn: "Okay, I Understand",
      helpSteps: {
        1: [
          "Type or speak your starting station in the 'From' box.",
          "Type or speak where you want to go in the 'To' box. You can also tap a popular route below.",
          "Pick a date by tapping Today, Tomorrow, or Day After.",
          "Tap the big green 'Find My Train' button to see 3 easy train options."
        ],
        2: [
          "We show only 3 simple trains so it is easy to compare.",
          "The train with the orange 'Recommended for You' badge has a comfortable timing.",
          "Tap 'Hear Details' on any train if you prefer to listen.",
          "Tap 'Choose This Train' when you are ready."
        ],
        3: [
          "Type or speak the passenger's full name.",
          "Use the + or − buttons to choose how many people are travelling.",
          "Tap 'Confirm My Ticket'. We will read your details aloud first so you can double-check.",
          "Remember: this is only a practice demo ticket. No real payment is taken."
        ],
        ticket: [
          "Your practice ticket is ready and saved on this device.",
          "Tap 'Hear Ticket Details' to listen to your journey information.",
          "Tap 'Print / Save Ticket' if you want a paper copy or PDF.",
          "Tap 'Plan Another Journey' whenever you want to try again."
        ]
      },

      // Gentle notices & feedback
      gentleMissingFrom: "Let's gently add your starting station in the 'From' box first.",
      gentleMissingTo: "Great start! Now tell us your destination in the 'To' box.",
      gentleSameStation: "Your starting and destination stations look the same. Please choose two different stations.",
      gentleMissingDate: "Please choose a travel date so we can find trains for you.",
      gentleMissingName: "Please type or speak the passenger's name before confirming.",
      toastSwapped: "Stations swapped!",
      toastRouteSelected: "Route selected: {from} to {to}",
      toastDateSelected: "Travel date updated.",
      toastLargeTextOn: "Large text turned ON.",
      toastLargeTextOff: "Standard text size restored.",
      toastLanguageChanged: "Language changed to English.",
      toastVoiceUnsupported: "Voice input is not supported in this browser. No worries — please type in the box instead.",
      voiceListening: "Listening now... Please speak clearly.",
      voiceHeard: "Heard: “{text}”",
      voiceJourneyParsed: "Got it! {from} to {to}.",
      voiceNoMatch: "I heard “{text}”. Please tap the From or To mic to say one station at a time, or type it.",
      voiceStopped: "No worries! Tap the mic anytime to try again, or type directly.",

      // RailSaathi AI & Journey Buddy
      aiFabLabel: "Ask RailSaathi AI",
      aiTitle: "RailSaathi AI",
      aiSubtitle: "Your Personal Travel Companion",
      aiLangLabel: "Voice / Reply:",
      aiStatusChecking: "Checking…",
      aiStatusReady: "AI Connected",
      aiStatusOffline: "Helper Mode",
      aiGreeting: "Namaste! I am RailSaathi AI, your personal travel companion. Tell me where you want to go, or tap any question below. I will guide you one simple step at a time.",
      aiChip1: "How do I book a ticket?",
      aiChip2: "Find a train for me.",
      aiChip3: "Explain this page.",
      aiChip4: "What is a waiting list?",
      aiChip5: "What should I do after booking?",
      aiChip6: "I need help.",
      aiInputPlaceholder: "Ask me anything...",
      aiSendBtn: "Send",
      aiPrivacyNote: "Private & safe: Personal details are not sent to AI, and AI never confirms a booking without you.",
      aiMicPermissionText: "Allow microphone access so you can speak your question. You can turn it off anytime.",
      aiMicAllow: "Start Listening",
      aiMicCancel: "Not Now",
      aiSpeakThis: "Read Aloud",
      aiActionApplied: "Done! Updated for you.",
      buddyBadge: "AI PREPARATION GUIDE",
      buddyTitle: "Your Journey Buddy",
      buddySub: "Simple tips to help you prepare calmly before leaving home.",
      buddyHearBtn: "Hear Guide",
      stopSpeechBtn: "Stop",
      buddyLoading: "Preparing your personal travel guide…",
      buddyDisclaimer: "Note: This guide offers general preparation tips only. It does not provide live train tracking, platform numbers, or real-time railway alerts.",
      buddyBeforeLeaving: "Before Leaving Home",
      buddyDocuments: "Documents to Carry",
      buddyStationGuidance: "At the Station",
      buddySeniorTips: "Comfort Tips for Seniors",
      buddyChecklist: "Your Simple Checklist"
    },

    hi: {
      speechLang: "hi-IN",
      skipToContent: "मुख्य सामग्री पर जाएं",
      appName: "रेलसाथी",
      tagline: "वह तकनीक जो आपको समझती है।",
      largeText: "बड़े अक्षर",
      needHelpShort: "मदद चाहिए",
      step1Label: "खोजें",
      step2Label: "ट्रेन चुनें",
      step3Label: "टिकट पक्का करें",
      prototypeBanner: "डेमो प्रोटोटाइप: केवल नमूना ट्रेन डेटा। कोई असली टिकट बुक नहीं होता।",

      // Screen 1
      greeting: "नमस्ते! आज आप कहाँ यात्रा करना चाहते हैं?",
      greetingSub: "बताइए आप कहाँ से चल रहे हैं और कहाँ जाना चाहते हैं। आप लिख सकते हैं या बस बोल सकते हैं।",
      listenGreeting: "इस पेज को सुनें",
      speakJourneyBtn: "अपनी यात्रा बोलकर बताएं",
      speakJourneyHint: "दबाएं और बोलें: “गुवाहाटी से नई दिल्ली”",
      fromLabel: "कहाँ से (प्रस्थान स्टेशन)",
      fromPlaceholder: "जैसे: गुवाहाटी",
      micFromAria: "प्रस्थान स्टेशन बोलें",
      toLabel: "कहाँ तक (गंतव्य स्टेशन)",
      toPlaceholder: "जैसे: नई दिल्ली",
      micToAria: "गंतव्य स्टेशन बोलें",
      swapStations: "बदलें",
      popularStations: "प्रसिद्ध मार्ग:",
      dateLabel: "आप कब यात्रा करना चाहते हैं?",
      today: "आज",
      tomorrow: "कल",
      dayAfter: "परसों",
      findMyTrain: "मेरी ट्रेन खोजें",
      needHelpBtn: "मदद चाहिए?",
      savedTicketFound: "आपका पहले का एक सेव किया हुआ डेमो टिकट है।",
      viewSavedTicket: "मेरा टिकट देखें",

      // Screen 2
      backToSearch: "वापस खोज पर जाएं",
      hearAllTrains: "तीनों ट्रेनें सुनें",
      chooseTrainTitle: "एक आरामदायक ट्रेन चुनें",
      sampleTrainNote: "3 आसान नमूना विकल्प दिखाए जा रहे हैं (लाइव रेलवे उपलब्धता नहीं)।",
      recommendedBadge: "आपके लिए सबसे अच्छी",
      trainNumberPrefix: "ट्रेन नं.",
      seatsAvailable: "सीट उपलब्ध हैं",
      fewSeatsLeft: "कुछ सीटें बची हैं",
      sampleFareLabel: "नमूना किराया (प्रति व्यक्ति)",
      hearThisTrain: "विवरण सुनें",
      chooseThisTrain: "यह ट्रेन चुनें",
      confusedPrompt: "समझ नहीं आ रहा कौन-सी ट्रेन चुनें?",

      // Screen 3
      backToTrains: "वापस ट्रेनों पर जाएं",
      hearSummaryBtn: "विवरण सुनें",
      confirmTitle: "लगभग हो गया! अपनी जानकारी जांचें",
      confirmSub: "नीचे यात्री का नाम लिखें। पुष्टि से पहले हम आपका विवरण बोलकर सुनाएंगे।",
      passengerDetails: "यात्री का विवरण",
      passengerNameLabel: "यात्री का पूरा नाम",
      passengerNamePlaceholder: "अपना पूरा नाम लिखें",
      micNameAria: "अपना नाम बोलें",
      passengerNameHint: "उदाहरण: राजेश शर्मा या सुनीता देवी",
      travellersLabel: "यात्रियों की संख्या",
      prototypeInlineTitle: "प्रोटोटाइप सूचना:",
      prototypeInlineBody: "यह केवल अभ्यास के लिए डेमो टिकट है। कोई पैसा नहीं कटता और न ही असली सीट बुक होती है।",
      bookingSummary: "बुकिंग सारांश",
      summaryTrain: "ट्रेन",
      summaryDate: "यात्रा की तारीख",
      summaryFrom: "प्रस्थान",
      summaryTo: "आगमन",
      summaryDuration: "कुल समय",
      summaryTravellers: "यात्री",
      summaryTotalFare: "कुल नमूना किराया",
      confirmMyTicket: "मेरा टिकट पक्का करें",

      // Pre-confirm modal
      finalCheckTitle: "कृपया अपनी जानकारी जांच लें",
      finalCheckSub: "हम आपकी बुकिंग बोलकर सुना रहे हैं ताकि आप पूरी तरह निश्चिंत रहें।",
      finalConfirmYes: "हाँ, मेरा टिकट पक्का करें",
      finalConfirmCancel: "रुकिए, मुझे बदलना है",

      // Ticket success
      successHeadline: "बहुत बढ़िया! आपकी यात्रा की जानकारी तैयार है।",
      successSub: "आपका नमूना टिकट इस डिवाइस पर सेव हो गया है। आप इसे सुन या प्रिंट कर सकते हैं।",
      demoTicketBadge: "डेमो प्रोटोटाइप टिकट",
      bookingIdLabel: "डेमो बुकिंग आईडी",
      passengerLabel: "यात्री",
      statusLabel: "स्थिति",
      statusConfirmed: "डेमो कन्फर्म (अभ्यास)",
      disclaimerTitle: "महत्वपूर्ण:",
      disclaimerBody: "यह केवल प्रदर्शन के लिए डेमो टिकट है, असली भारतीय रेलवे आरक्षण नहीं है।",
      hearTicketBtn: "टिकट का विवरण सुनें",
      printTicketBtn: "टिकट प्रिंट / सेव करें",
      planAnotherBtn: "एक और यात्रा प्लान करें",

      footerText: "रेलसाथी · सरलता और भरोसे के लिए बनाया गया · TBJ Mission 2028 Round 1 प्रोटोटाइप",

      // Help modal (No Fear Mode)
      helpModalTitle: "चिंता न करें, मैं मदद के लिए हूँ!",
      helpReassurance: "आराम से समय लें। यहाँ कुछ भी गलत नहीं होगा और कोई असली पैसा नहीं कटेगा।",
      readHelpBtn: "मदद बोलकर सुनें",
      okayUnderstandBtn: "ठीक है, समझ गया",
      helpSteps: {
        1: [
          "'कहाँ से' बॉक्स में अपना शुरुआती स्टेशन लिखें या माइक दबाकर बोलें।",
          "'कहाँ तक' बॉक्स में अपनी मंज़िल का स्टेशन लिखें या बोलें। आप नीचे प्रसिद्ध मार्ग भी चुन सकते हैं।",
          "आज, कल या परसों दबाकर तारीख चुनें।",
          "3 आसान ट्रेन देखने के लिए बड़ा हरा 'मेरी ट्रेन खोजें' बटन दबाएं।"
        ],
        2: [
          "हम केवल 3 सरल ट्रेनें दिखाते हैं ताकि चुनना आसान रहे।",
          "नारंगी 'आपके लिए सबसे अच्छी' बैज वाली ट्रेन का समय आरामदायक है।",
          "अगर सुनना चाहते हैं तो किसी भी ट्रेन पर 'विवरण सुनें' दबाएं।",
          "पसंद आने पर 'यह ट्रेन चुनें' दबाएं।"
        ],
        3: [
          "यात्री का पूरा नाम लिखें या बोलकर डालें।",
          "यात्रियों की संख्या बदलने के लिए + या − बटन दबाएं।",
          "'मेरा टिकट पक्का करें' दबाएं। पुष्टि से पहले हम सब बोलकर सुनाएंगे।",
          "याद रखें: यह सिर्फ अभ्यास का डेमो टिकट है, कोई भुगतान नहीं होता।"
        ],
        ticket: [
          "आपका अभ्यास टिकट तैयार है और इसी फोन/कंप्यूटर पर सेव है।",
          "जानकारी सुनने के लिए 'टिकट का विवरण सुनें' दबाएं।",
          "कॉपी या PDF के लिए 'टिकट प्रिंट / सेव करें' दबाएं।",
          "दोबारा अभ्यास के लिए 'एक और यात्रा प्लान करें' दबाएं।"
        ]
      },

      // Gentle notices & feedback
      gentleMissingFrom: "आइए पहले 'कहाँ से' बॉक्स में अपना शुरुआती स्टेशन लिखें या बोलें।",
      gentleMissingTo: "बहुत अच्छा! अब 'कहाँ तक' बॉक्स में बताइए आप कहाँ जाना चाहते हैं।",
      gentleSameStation: "शुरुआती और मंज़िल स्टेशन एक जैसे हैं। कृपया दो अलग स्टेशन चुनें।",
      gentleMissingDate: "कृपया यात्रा की तारीख चुनें ताकि हम ट्रेन खोज सकें।",
      gentleMissingName: "कृपया पुष्टि से पहले यात्री का नाम लिखें या बोलें।",
      toastSwapped: "स्टेशन बदल दिए गए!",
      toastRouteSelected: "मार्ग चुना गया: {from} से {to}",
      toastDateSelected: "यात्रा की तारीख बदल गई।",
      toastLargeTextOn: "बड़े अक्षर चालू हो गए।",
      toastLargeTextOff: "सामान्य अक्षर आकार चालू हो गया।",
      toastLanguageChanged: "भाषा हिन्दी में बदल गई।",
      toastVoiceUnsupported: "इस ब्राउज़र में बोलकर लिखने की सुविधा उपलब्ध नहीं है। चिंता न करें — कृपया बॉक्स में लिखें।",
      voiceListening: "सुन रहा हूँ... कृपया साफ बोलें।",
      voiceHeard: "सुना गया: “{text}”",
      voiceJourneyParsed: "समझ गया! {from} से {to}।",
      voiceNoMatch: "मैंने “{text}” सुना। कृपया 'कहाँ से' या 'कहाँ तक' वाला माइक दबाकर एक-एक स्टेशन बोलें, या टाइप करें।",
      voiceStopped: "कोई बात नहीं! दोबारा कोशिश करने के लिए माइक दबाएं या सीधे टाइप करें।",

      // RailSaathi AI & Journey Buddy
      aiFabLabel: "रेलसाथी AI से पूछें",
      aiTitle: "रेलसाथी AI",
      aiSubtitle: "आपका व्यक्तिगत यात्रा साथी",
      aiLangLabel: "भाषा / आवाज़:",
      aiStatusChecking: "जांच हो रही है…",
      aiStatusReady: "AI जुड़ा है",
      aiStatusOffline: "सहायक मोड",
      aiGreeting: "नमस्ते! मैं रेलसाथी AI हूँ, आपका यात्रा साथी। आप कहाँ जाना चाहते हैं बताएं, या नीचे कोई सवाल दबाएं। मैं हर कदम आसान भाषा में समझाऊँगा।",
      aiChip1: "टिकट कैसे बुक करें?",
      aiChip2: "मेरे लिए ट्रेन खोजें।",
      aiChip3: "यह पेज समझाएं।",
      aiChip4: "वेटिंग लिस्ट क्या होती है?",
      aiChip5: "बुकिंग के बाद क्या करें?",
      aiChip6: "मुझे मदद चाहिए।",
      aiInputPlaceholder: "कुछ भी पूछें...",
      aiSendBtn: "भेजें",
      aiPrivacyNote: "सुरक्षित और निजी: व्यक्तिगत जानकारी AI को नहीं भेजी जाती, और AI आपके बिना टिकट पक्का नहीं करता।",
      aiMicPermissionText: "अपना सवाल बोलने के लिए माइक की अनुमति दें। आप इसे कभी भी बंद कर सकते हैं।",
      aiMicAllow: "सुनना शुरू करें",
      aiMicCancel: "अभी नहीं",
      aiSpeakThis: "बोलकर सुनें",
      aiActionApplied: "हो गया! आपके लिए अपडेट कर दिया।",
      buddyBadge: "AI तैयारी गाइड",
      buddyTitle: "आपका जर्नी बडी",
      buddySub: "घर से निकलने से पहले आराम से तैयारी करने के आसान सुझाव।",
      buddyHearBtn: "गाइड सुनें",
      stopSpeechBtn: "रोकें",
      buddyLoading: "आपकी व्यक्तिगत यात्रा गाइड तैयार हो रही है…",
      buddyDisclaimer: "नोट: यह गाइड केवल सामान्य तैयारी के सुझाव देती है। इसमें लाइव ट्रेन ट्रैकिंग, प्लेटफॉर्म नंबर या रियल-टाइम रेलवे अलर्ट नहीं हैं।",
      buddyBeforeLeaving: "घर से निकलने से पहले",
      buddyDocuments: "साथ रखने वाले कागज़ात",
      buddyStationGuidance: "स्टेशन पर मार्गदर्शन",
      buddySeniorTips: "वरिष्ठ नागरिकों के लिए सुझाव",
      buddyChecklist: "आपकी आसान चेकलिस्ट"
    }

    /* -------------------------------------------------------------------
       READY FOR ASSAMESE (as):
       To add Assamese, copy the `en` object above into `as: { ... }`,
       set `speechLang: "as-IN"`, translate the strings, and uncomment
       the Assamese button in index.html.
       ------------------------------------------------------------------- */
  };

  /* -------------------------------------------------------------------
     2. Sample Indian Railway Stations & Route Data (Demo Only)
     ------------------------------------------------------------------- */
  const STATIONS = [
    { name: "Guwahati", code: "GHY", aliases: ["गुवाहाटी", "gauhati"] },
    { name: "New Delhi", code: "NDLS", aliases: ["delhi", "नई दिल्ली", "दिल्ली"] },
    { name: "Kolkata", code: "HWH", aliases: ["howrah", "कोलकाता", "हावड़ा"] },
    { name: "Mumbai", code: "CSMT", aliases: ["bombay", "मुंबई", "बम्बई"] },
    { name: "Bengaluru", code: "SBC", aliases: ["bangalore", "बेंगलुरु", "बंगलौर"] },
    { name: "Chennai", code: "MAS", aliases: ["madras", "चेन्नई", "मद्रास"] },
    { name: "Jaipur", code: "JP", aliases: ["जयपुर"] },
    { name: "Lucknow", code: "LKO", aliases: ["लखनऊ"] },
    { name: "Patna", code: "PNBE", aliases: ["पटना"] },
    { name: "Varanasi", code: "BSB", aliases: ["banaras", "kashi", "वाराणसी", "बनारस"] },
    { name: "Dibrugarh", code: "DBRG", aliases: ["डिब्रूगढ़"] },
    { name: "Silchar", code: "SCL", aliases: ["सिलचर"] },
    { name: "Ahmedabad", code: "ADI", aliases: ["अहमदाबाद"] },
    { name: "Pune", code: "PUNE", aliases: ["पुणे"] },
    { name: "Hyderabad", code: "HYB", aliases: ["हैदराबाद"] },
    { name: "Bhopal", code: "BPL", aliases: ["भोपाल"] },
    { name: "Chandigarh", code: "CDG", aliases: ["चंडीगढ़"] },
    { name: "Bhubaneswar", code: "BBS", aliases: ["भुवनेश्वर"] }
  ];

  /* -------------------------------------------------------------------
     3. Application State & DOM References
     ------------------------------------------------------------------- */
  const STORAGE_KEYS = {
    lang: "railsaathi_lang",
    largeText: "railsaathi_large_text",
    lastBooking: "railsaathi_last_booking"
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) === "hi" ? "hi" : "en",
    largeText: localStorage.getItem(STORAGE_KEYS.largeText) === "true",
    currentScreen: 1,
    showingTicket: false,
    from: "",
    to: "",
    date: "",
    trains: [],
    selectedTrain: null,
    travellers: 1,
    passengerName: "",
    confirmedBooking: null
  };

  let activeRecognition = null;
  let toastTimer = null;

  const els = {
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    textSizeToggle: document.getElementById("textSizeToggle"),
    headerHelpBtn: document.getElementById("headerHelpBtn"),
    stepIndicators: Array.from(document.querySelectorAll("[data-step-indicator]")),
    liveToast: document.getElementById("liveToast"),

    screen1: document.getElementById("screen-1"),
    screen2: document.getElementById("screen-2"),
    screen3: document.getElementById("screen-3"),

    // Screen 1
    readWelcomeBtn: document.getElementById("readWelcomeBtn"),
    searchNotice: document.getElementById("searchNotice"),
    voiceJourneyBtn: document.getElementById("voiceJourneyBtn"),
    voiceStatusText: document.getElementById("voiceStatusText"),
    searchForm: document.getElementById("searchForm"),
    fromStation: document.getElementById("fromStation"),
    toStation: document.getElementById("toStation"),
    fromArrowBtn: document.getElementById("fromArrowBtn"),
    toArrowBtn: document.getElementById("toArrowBtn"),
    fromStationList: document.getElementById("fromStationList"),
    toStationList: document.getElementById("toStationList"),
    micFromBtn: document.getElementById("micFromBtn"),
    micToBtn: document.getElementById("micToBtn"),
    swapStationsBtn: document.getElementById("swapStationsBtn"),
    popularRouteChips: document.getElementById("popularRouteChips"),
    travelDate: document.getElementById("travelDate"),
    quickDateBtns: Array.from(document.querySelectorAll(".date-pill")),
    screen1HelpBtn: document.getElementById("screen1HelpBtn"),
    savedBookingBanner: document.getElementById("savedBookingBanner"),
    viewSavedTicketBtn: document.getElementById("viewSavedTicketBtn"),
    stationSuggestions: document.getElementById("stationSuggestions"),

    // Screen 2
    backToSearchBtn: document.getElementById("backToSearchBtn"),
    hearAllTrainsBtn: document.getElementById("hearAllTrainsBtn"),
    routeSummaryText: document.getElementById("routeSummaryText"),
    trainList: document.getElementById("trainList"),
    screen2HelpBtn: document.getElementById("screen2HelpBtn"),

    // Screen 3
    bookingFormView: document.getElementById("bookingFormView"),
    ticketSuccessView: document.getElementById("ticketSuccessView"),
    backToTrainsBtn: document.getElementById("backToTrainsBtn"),
    hearBookingSummaryBtn: document.getElementById("hearBookingSummaryBtn"),
    confirmNotice: document.getElementById("confirmNotice"),
    passengerName: document.getElementById("passengerName"),
    micNameBtn: document.getElementById("micNameBtn"),
    decTravellers: document.getElementById("decTravellers"),
    incTravellers: document.getElementById("incTravellers"),
    travellerCount: document.getElementById("travellerCount"),
    bookingSummaryContent: document.getElementById("bookingSummaryContent"),
    confirmTicketBtn: document.getElementById("confirmTicketBtn"),
    screen3HelpBtn: document.getElementById("screen3HelpBtn"),

    // Ticket View
    ticketBookingId: document.getElementById("ticketBookingId"),
    ticketBodyContent: document.getElementById("ticketBodyContent"),
    hearTicketBtn: document.getElementById("hearTicketBtn"),
    printTicketBtn: document.getElementById("printTicketBtn"),
    newJourneyBtn: document.getElementById("newJourneyBtn"),

    // Modals
    confirmCheckModal: document.getElementById("confirmCheckModal"),
    finalCheckDetails: document.getElementById("finalCheckDetails"),
    finalConfirmYesBtn: document.getElementById("finalConfirmYesBtn"),
    finalConfirmCancelBtn: document.getElementById("finalConfirmCancelBtn"),

    helpModal: document.getElementById("helpModal"),
    helpModalBody: document.getElementById("helpModalBody"),
    readHelpAloudBtn: document.getElementById("readHelpAloudBtn"),
    closeHelpModalBtn: document.getElementById("closeHelpModalBtn"),

    // Journey Buddy
    journeyBuddySection: document.getElementById("journeyBuddySection"),
    journeyBuddyContent: document.getElementById("journeyBuddyContent"),
    hearJourneyBuddyBtn: document.getElementById("hearJourneyBuddyBtn"),
    stopBuddySpeechBtn: document.getElementById("stopBuddySpeechBtn"),

    // RailSaathi AI Chat
    aiFabBtn: document.getElementById("aiFabBtn"),
    aiChatPanel: document.getElementById("aiChatPanel"),
    aiStopSpeechBtn: document.getElementById("aiStopSpeechBtn"),
    aiClearBtn: document.getElementById("aiClearBtn"),
    aiCloseBtn: document.getElementById("aiCloseBtn"),
    aiLangSelect: document.getElementById("aiLangSelect"),
    aiStatusBadge: document.getElementById("aiStatusBadge"),
    aiMessages: document.getElementById("aiMessages"),
    aiMicPermissionBanner: document.getElementById("aiMicPermissionBanner"),
    aiMicAllowBtn: document.getElementById("aiMicAllowBtn"),
    aiMicCancelBtn: document.getElementById("aiMicCancelBtn"),
    aiChatForm: document.getElementById("aiChatForm"),
    aiMicBtn: document.getElementById("aiMicBtn"),
    aiTextInput: document.getElementById("aiTextInput"),
    aiSendBtn: document.getElementById("aiSendBtn")
  };

  /* -------------------------------------------------------------------
     4. Helper Functions
     ------------------------------------------------------------------- */
  function t(key, vars = {}) {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    let value = dict[key] ?? TRANSLATIONS.en[key] ?? key;
    if (typeof value === "string") {
      Object.entries(vars).forEach(([k, v]) => {
        value = value.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
      });
    }
    return value;
  }

  function formatDateISO(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatReadableDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-").map(Number);
    if (parts.length !== 3) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const locale = state.lang === "hi" ? "hi-IN" : "en-IN";
    return d.toLocaleDateString(locale, {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function formatRupees(amount) {
    return `₹ ${Number(amount).toLocaleString("en-IN")}`;
  }

  function showToast(message) {
    if (!els.liveToast) return;
    els.liveToast.textContent = message;
    els.liveToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.liveToast.hidden = true;
    }, 3600);
  }

  function showGentleNotice(element, message) {
    if (!element) return;
    element.textContent = message;
    element.hidden = false;
    element.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function clearNotice(element) {
    if (!element) return;
    element.hidden = true;
    element.textContent = "";
  }

  function normalizeStationName(raw) {
    const cleaned = String(raw || "").trim();
    if (!cleaned) return "";
    const lower = cleaned.toLowerCase();
    const match = STATIONS.find(
      (s) =>
        s.name.toLowerCase() === lower ||
        s.code.toLowerCase() === lower ||
        s.aliases.some((a) => a.toLowerCase() === lower || lower.includes(a.toLowerCase())) ||
        lower.includes(s.name.toLowerCase())
    );
    return match ? match.name : cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  function generateBookingId() {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    return `RS-${year}-${randomNum}`;
  }

  /* -------------------------------------------------------------------
     5. Speech Synthesis (Text-to-Speech)
     ------------------------------------------------------------------- */
  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (els.aiStopSpeechBtn) els.aiStopSpeechBtn.hidden = true;
    if (els.stopBuddySpeechBtn) els.stopBuddySpeechBtn.hidden = true;
  }

  function speakText(text, onEnd, langOverride) {
    if (!("speechSynthesis" in window) || !text) {
      if (typeof onEnd === "function") onEnd();
      return;
    }
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    const useLang = langOverride || state.lang;
    const langMap = { en: "en-IN", hi: "hi-IN", as: "as-IN" };
    const desiredLang = langMap[useLang] || t("speechLang");
    utterance.lang = desiredLang;
    utterance.rate = 0.9; // Calm, senior-friendly pace
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.toLowerCase() === desiredLang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(useLang));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    if (els.aiStopSpeechBtn) els.aiStopSpeechBtn.hidden = false;
    if (els.stopBuddySpeechBtn && state.currentScreen === 3 && state.showingTicket) {
      els.stopBuddySpeechBtn.hidden = false;
    }

    const done = () => {
      if (els.aiStopSpeechBtn) els.aiStopSpeechBtn.hidden = true;
      if (els.stopBuddySpeechBtn) els.stopBuddySpeechBtn.hidden = true;
      if (typeof onEnd === "function") onEnd();
    };
    utterance.onend = done;
    utterance.onerror = done;

    window.speechSynthesis.speak(utterance);
  }

  /* -------------------------------------------------------------------
     6. Voice Recognition (Web Speech API with graceful fallback)
     ------------------------------------------------------------------- */
  function getSpeechRecognition() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function stopListening() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (err) {
        // Ignore if already stopped
      }
      activeRecognition = null;
    }
    document.querySelectorAll(".is-listening").forEach((el) => el.classList.remove("is-listening"));
  }

  function startVoiceInput(buttonEl, onResult) {
    const Recognition = getSpeechRecognition();
    if (!Recognition) {
      const msg = t("toastVoiceUnsupported");
      els.voiceStatusText.textContent = msg;
      showToast(msg);
      speakText(msg);
      return;
    }

    stopSpeaking();
    stopListening();

    const recognition = new Recognition();
    recognition.lang = t("speechLang");
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    activeRecognition = recognition;

    if (buttonEl) buttonEl.classList.add("is-listening");
    els.voiceStatusText.textContent = t("voiceListening");
    showToast(t("voiceListening"));

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      els.voiceStatusText.textContent = t("voiceHeard", { text: transcript });
      onResult(transcript);
    };

    recognition.onerror = () => {
      els.voiceStatusText.textContent = t("voiceStopped");
    };

    recognition.onend = () => {
      if (buttonEl) buttonEl.classList.remove("is-listening");
      activeRecognition = null;
    };

    try {
      recognition.start();
    } catch (err) {
      if (buttonEl) buttonEl.classList.remove("is-listening");
      els.voiceStatusText.textContent = t("voiceStopped");
    }
  }

  function parseJourneyPhrase(phrase) {
    const text = phrase.trim();
    // English pattern: "from X to Y" or "X to Y"
    const enMatch = text.match(/(?:from\s+)?(.+?)\s+to\s+(.+)/i);
    if (enMatch) {
      return {
        from: normalizeStationName(enMatch[1].replace(/travel|go|train|book/gi, "").trim()),
        to: normalizeStationName(enMatch[2].replace(/tomorrow|today|please/gi, "").trim())
      };
    }

    // Hindi pattern: "X से Y" or "X से Y तक"
    const hiMatch = text.match(/(.+?)\s+से\s+(.+?)(?:\s+तक)?$/);
    if (hiMatch) {
      return {
        from: normalizeStationName(hiMatch[1]),
        to: normalizeStationName(hiMatch[2])
      };
    }

    return null;
  }

  /* -------------------------------------------------------------------
     7. Dynamic Sample Train Generator (Always Max 3 Options)
     ------------------------------------------------------------------- */
  function generateSampleTrains(from, to) {
    const seed = hashString(`${from.toLowerCase()}-${to.toLowerCase()}`);
    const baseFare = 650 + (seed % 9) * 120;
    const baseHours = 6 + (seed % 14);
    const isShort = baseHours <= 10;

    return [
      {
        id: "t1",
        name: state.lang === "hi" ? "रेलसाथी आराम एक्सप्रेस" : "RailSaathi Comfort Express",
        number: String(12400 + (seed % 500)),
        depTime: "08:15 AM",
        arrTime: isShort ? "04:45 PM" : "06:30 AM (+1)",
        duration: isShort ? `${baseHours}h 30m` : `${baseHours + 4}h 15m`,
        fromStation: from,
        toStation: to,
        fare: baseFare + 240,
        statusKey: "seatsAvailable",
        statusClass: "available",
        recommended: true
      },
      {
        id: "t2",
        name: state.lang === "hi" ? "सवेरा जन एक्सप्रेस" : "Savera Jan Express",
        number: String(15600 + (seed % 400)),
        depTime: "11:40 AM",
        arrTime: isShort ? "09:10 PM" : "10:55 AM (+1)",
        duration: isShort ? `${baseHours + 1}h 30m` : `${baseHours + 5}h 15m`,
        fromStation: from,
        toStation: to,
        fare: baseFare,
        statusKey: "seatsAvailable",
        statusClass: "available",
        recommended: false
      },
      {
        id: "t3",
        name: state.lang === "hi" ? "संध्या सुपरफास्ट" : "Sandhya Superfast",
        number: String(22300 + (seed % 300)),
        depTime: "06:20 PM",
        arrTime: isShort ? "03:05 AM (+1)" : "04:45 PM (+1)",
        duration: isShort ? `${baseHours}h 45m` : `${baseHours + 4}h 25m`,
        fromStation: from,
        toStation: to,
        fare: baseFare + 140,
        statusKey: "fewSeatsLeft",
        statusClass: "limited",
        recommended: false
      }
    ];
  }

  /* -------------------------------------------------------------------
     8. Navigation (Strict 3 Screens)
     ------------------------------------------------------------------- */
  function goToScreen(num) {
    stopListening();
    state.currentScreen = num;

    els.screen1.hidden = num !== 1;
    els.screen2.hidden = num !== 2;
    els.screen3.hidden = num !== 3;

    els.screen1.classList.toggle("is-active", num === 1);
    els.screen2.classList.toggle("is-active", num === 2);
    els.screen3.classList.toggle("is-active", num === 3);

    els.stepIndicators.forEach((stepEl) => {
      const idx = Number(stepEl.getAttribute("data-step-indicator"));
      stepEl.classList.toggle("is-current", idx === num);
      stepEl.classList.toggle("is-done", idx < num);
      if (idx === num) {
        stepEl.setAttribute("aria-current", "step");
      } else {
        stepEl.removeAttribute("aria-current");
      }
    });

    if (num === 3) {
      els.bookingFormView.hidden = state.showingTicket;
      els.ticketSuccessView.hidden = !state.showingTicket;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------------------------------------------------------
     9. Rendering Functions
     ------------------------------------------------------------------- */
  function closeCityDropdown(inputEl, arrowBtn, listEl) {
    if (!listEl) return;
    listEl.hidden = true;
    inputEl.setAttribute("aria-expanded", "false");
    arrowBtn.setAttribute("aria-expanded", "false");
  }

  function closeAllCityDropdowns() {
    closeCityDropdown(els.fromStation, els.fromArrowBtn, els.fromStationList);
    closeCityDropdown(els.toStation, els.toArrowBtn, els.toStationList);
  }

  function renderCityDropdown(inputEl, arrowBtn, listEl, showAll) {
    const query = showAll ? "" : inputEl.value.trim().toLowerCase();
    const currentValue = inputEl.value.trim().toLowerCase();
    const matches = STATIONS.filter((s) => {
      if (!query) return true;
      return (
        s.name.toLowerCase().includes(query) ||
        s.code.toLowerCase().includes(query) ||
        s.aliases.some((a) => a.toLowerCase().includes(query))
      );
    });

    if (matches.length === 0) {
      const emptyMsg = state.lang === "hi" ? "कोई शहर नहीं मिला। आप सीधे लिख सकते हैं।" : "No matching city. You can keep typing.";
      listEl.innerHTML = `<li class="city-empty" role="presentation">${emptyMsg}</li>`;
    } else {
      listEl.innerHTML = matches
        .map((s) => {
          const isSelected = s.name.toLowerCase() === currentValue;
          return `
            <li
              class="city-option ${isSelected ? "is-selected" : ""}"
              role="option"
              aria-selected="${isSelected}"
              data-city="${s.name}"
            >
              <span>${s.name}</span>
              <span class="city-option-code">${s.code}</span>
            </li>
          `;
        })
        .join("");

      listEl.querySelectorAll(".city-option").forEach((opt) => {
        opt.addEventListener("click", () => {
          inputEl.value = opt.getAttribute("data-city");
          clearNotice(els.searchNotice);
          closeCityDropdown(inputEl, arrowBtn, listEl);
        });
      });
    }

    listEl.hidden = false;
    inputEl.setAttribute("aria-expanded", "true");
    arrowBtn.setAttribute("aria-expanded", "true");
  }

  function bindCityCombobox(inputEl, arrowBtn, listEl) {
    arrowBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = !listEl.hidden;
      closeAllCityDropdowns();
      if (!isOpen) {
        // Always show ALL cities when clicking the dropdown arrow
        renderCityDropdown(inputEl, arrowBtn, listEl, true);
      }
    });

    inputEl.addEventListener("input", () => {
      renderCityDropdown(inputEl, arrowBtn, listEl, false);
    });

    inputEl.addEventListener("focus", () => {
      if (inputEl.value.trim() === "") {
        closeAllCityDropdowns();
        renderCityDropdown(inputEl, arrowBtn, listEl, true);
      }
    });
  }

  function populateStationSuggestions() {
    if (!els.stationSuggestions) return;
    els.stationSuggestions.innerHTML = STATIONS.map(
      (s) => `<option value="${s.name}">${s.name} (${s.code})</option>`
    ).join("");
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    els.langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Re-render dynamic screens cleanly
    if (state.from && state.to && state.trains.length) {
      const prevId = state.selectedTrain ? state.selectedTrain.id : null;
      state.trains = generateSampleTrains(state.from, state.to);
      if (prevId) {
        state.selectedTrain = state.trains.find((tr) => tr.id === prevId) || state.trains[0];
      }
      renderTrainList();
    }

    if (state.selectedTrain) {
      renderBookingSummary();
    }

    if (state.confirmedBooking) {
      renderConfirmedTicket(state.confirmedBooking);
    }
  }

  function applyTextSize() {
    document.documentElement.classList.toggle("large-text", state.largeText);
    els.textSizeToggle.classList.toggle("is-active", state.largeText);
    els.textSizeToggle.setAttribute("aria-pressed", String(state.largeText));
  }

  function renderTrainList() {
    const readableDate = formatReadableDate(state.date);
    els.routeSummaryText.textContent = `${state.from} → ${state.to} · ${readableDate}`;

    els.trainList.innerHTML = state.trains
      .slice(0, 3)
      .map(
        (train) => `
      <article class="train-card ${train.recommended ? "is-recommended" : ""}">
        ${
          train.recommended
            ? `<div class="recommended-badge">⭐ ${t("recommendedBadge")}</div>`
            : ""
        }
        <div class="train-card-header">
          <div>
            <h2 class="train-name">${train.name}</h2>
            <p class="train-number">${t("trainNumberPrefix")} ${train.number}</p>
          </div>
          <span class="status-pill ${train.statusClass}">
            ${train.statusClass === "available" ? "✓" : "●"} ${t(train.statusKey)}
          </span>
        </div>

        <div class="train-timing-row">
          <div class="time-block">
            <span class="time-value">${train.depTime}</span>
            <span class="station-value">${train.fromStation}</span>
          </div>

          <div class="duration-block">
            <span class="duration-text">${train.duration}</span>
            <span class="duration-line" aria-hidden="true"></span>
          </div>

          <div class="time-block end">
            <span class="time-value">${train.arrTime}</span>
            <span class="station-value">${train.toStation}</span>
          </div>
        </div>

        <div class="train-card-footer">
          <div class="fare-block">
            <span class="fare-label">${t("sampleFareLabel")}</span>
            <span class="fare-amount">${formatRupees(train.fare)}</span>
          </div>

          <div class="train-actions">
            <button type="button" class="audio-outline-btn hear-train-btn" data-train-id="${train.id}">
              🔊 ${t("hearThisTrain")}
            </button>
            <button type="button" class="primary-btn choose-train-btn" data-train-id="${train.id}">
              ${t("chooseThisTrain")}
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    els.trainList.querySelectorAll(".hear-train-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const train = state.trains.find((tr) => tr.id === btn.dataset.trainId);
        if (train) speakText(buildTrainSpeech(train));
      });
    });

    els.trainList.querySelectorAll(".choose-train-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const train = state.trains.find((tr) => tr.id === btn.dataset.trainId);
        if (!train) return;
        state.selectedTrain = train;
        state.showingTicket = false;
        clearNotice(els.confirmNotice);
        renderBookingSummary();
        goToScreen(3);
        showToast(`${train.name} (${train.number})`);
      });
    });
  }

  function buildTrainSpeech(train) {
    const statusText = t(train.statusKey);
    if (state.lang === "hi") {
      return `${train.name}, नंबर ${train.number}। ${train.fromStation} से ${train.depTime} पर चलेगी और ${train.toStation} पर ${train.arrTime} पर पहुँचेगी। कुल समय ${train.duration}। नमूना किराया ${train.fare} रुपये प्रति व्यक्ति। स्थिति: ${statusText}।`;
    }
    return `${train.name}, number ${train.number}. Departs ${train.fromStation} at ${train.depTime}, arrives ${train.toStation} at ${train.arrTime}. Journey duration ${train.duration}. Sample fare ${train.fare} rupees per person. Status: ${statusText}.`;
  }

  function renderBookingSummary() {
    if (!state.selectedTrain) return;
    const totalFare = state.selectedTrain.fare * state.travellers;
    const readableDate = formatReadableDate(state.date);
    els.travellerCount.textContent = String(state.travellers);

    els.bookingSummaryContent.innerHTML = `
      <div class="summary-row">
        <span class="summary-label">${t("summaryTrain")}</span>
        <span class="summary-value">${state.selectedTrain.name}<br/><small>${state.selectedTrain.number}</small></span>
      </div>
      <div class="summary-row">
        <span class="summary-label">${t("summaryDate")}</span>
        <span class="summary-value">${readableDate}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">${t("summaryFrom")}</span>
        <span class="summary-value">${state.selectedTrain.fromStation} · ${state.selectedTrain.depTime}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">${t("summaryTo")}</span>
        <span class="summary-value">${state.selectedTrain.toStation} · ${state.selectedTrain.arrTime}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">${t("summaryDuration")}</span>
        <span class="summary-value">${state.selectedTrain.duration}</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">${t("summaryTravellers")}</span>
        <span class="summary-value">${state.travellers}</span>
      </div>
      <div class="summary-row total">
        <span class="summary-label">${t("summaryTotalFare")}</span>
        <span class="summary-value">${formatRupees(totalFare)}</span>
      </div>
    `;
  }

  function buildBookingSummarySpeech(name) {
    const train = state.selectedTrain;
    if (!train) return "";
    const total = train.fare * state.travellers;
    const dateText = formatReadableDate(state.date);
    const passenger = name || (state.lang === "hi" ? "यात्री" : "Passenger");

    if (state.lang === "hi") {
      return `कृपया अपनी जानकारी जांचें। यात्री का नाम: ${passenger}। ट्रेन: ${train.name}, नंबर ${train.number}। तारीख: ${dateText}। ${train.fromStation} से ${train.depTime} पर प्रस्थान, और ${train.toStation} पर ${train.arrTime} पर आगमन। कुल यात्री: ${state.travellers}। कुल नमूना किराया: ${total} रुपये। यह केवल डेमो टिकट है।`;
    }
    return `Please check your booking details. Passenger name: ${passenger}. Train: ${train.name}, number ${train.number}. Date: ${dateText}. Departs ${train.fromStation} at ${train.depTime}, arrives ${train.toStation} at ${train.arrTime}. Travellers: ${state.travellers}. Total sample fare: ${total} rupees. This is a demo ticket only.`;
  }

  function renderConfirmedTicket(booking) {
    els.ticketBookingId.textContent = booking.bookingId;
    const readableDate = formatReadableDate(booking.date);
    els.ticketBodyContent.innerHTML = `
      <div class="ticket-field full">
        <span class="ticket-field-label">${t("passengerLabel")}</span>
        <span class="ticket-field-value">${escapeHtml(booking.passengerName)} (${booking.travellers})</span>
      </div>
      <div class="ticket-field">
        <span class="ticket-field-label">${t("summaryTrain")}</span>
        <span class="ticket-field-value">${escapeHtml(booking.trainName)} (${escapeHtml(booking.trainNumber)})</span>
      </div>
      <div class="ticket-field">
        <span class="ticket-field-label">${t("summaryDate")}</span>
        <span class="ticket-field-value">${readableDate}</span>
      </div>
      <div class="ticket-field">
        <span class="ticket-field-label">${t("summaryFrom")}</span>
        <span class="ticket-field-value">${escapeHtml(booking.fromStation)} · ${escapeHtml(booking.depTime)}</span>
      </div>
      <div class="ticket-field">
        <span class="ticket-field-label">${t("summaryTo")}</span>
        <span class="ticket-field-value">${escapeHtml(booking.toStation)} · ${escapeHtml(booking.arrTime)}</span>
      </div>
      <div class="ticket-field">
        <span class="ticket-field-label">${t("summaryTotalFare")}</span>
        <span class="ticket-field-value">${formatRupees(booking.totalFare)}</span>
      </div>
      <div class="ticket-field">
        <span class="ticket-field-label">${t("statusLabel")}</span>
        <span class="ticket-field-value" style="color: var(--teal-dark);">✓ ${t("statusConfirmed")}</span>
      </div>
    `;
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  function checkSavedBooking() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.lastBooking) || "null");
      if (saved && saved.bookingId) {
        state.confirmedBooking = saved;
        els.savedBookingBanner.hidden = false;
      } else {
        els.savedBookingBanner.hidden = true;
      }
    } catch (err) {
      els.savedBookingBanner.hidden = true;
    }
  }

  /* -------------------------------------------------------------------
     10. No Fear Mode (Context-Aware Help Modal)
     ------------------------------------------------------------------- */
  function openHelpModal() {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    const key = state.currentScreen === 3 && state.showingTicket ? "ticket" : state.currentScreen;
    const steps = dict.helpSteps[key] || dict.helpSteps[1];

    els.helpModalBody.innerHTML = steps
      .map(
        (stepText, i) => `
        <div class="help-step-item">
          <span class="help-step-badge">${i + 1}</span>
          <p class="help-step-text">${stepText}</p>
        </div>
      `
      )
      .join("");

    els.helpModal.hidden = false;
    els.closeHelpModalBtn.focus();
  }

  function closeHelpModal() {
    stopSpeaking();
    els.helpModal.hidden = true;
  }

  /* -------------------------------------------------------------------
     11. Date Pill Sync
     ------------------------------------------------------------------- */
  function syncDatePills() {
    els.quickDateBtns.forEach((btn) => {
      const offset = Number(btn.getAttribute("data-date-offset"));
      btn.classList.toggle("is-selected", els.travelDate.value === formatDateISO(offset));
    });
  }

  /* -------------------------------------------------------------------
     12. Event Listeners
     ------------------------------------------------------------------- */
  function bindEvents() {
    // Home button
    els.brandHomeBtn.addEventListener("click", () => {
      stopSpeaking();
      state.showingTicket = false;
      goToScreen(1);
    });

    // Language switch
    els.langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!TRANSLATIONS[lang]) return;
        stopSpeaking();
        state.lang = lang;
        localStorage.setItem(STORAGE_KEYS.lang, lang);
        applyLanguage();
        showToast(t("toastLanguageChanged"));
      });
    });

    // Large text toggle
    els.textSizeToggle.addEventListener("click", () => {
      state.largeText = !state.largeText;
      localStorage.setItem(STORAGE_KEYS.largeText, String(state.largeText));
      applyTextSize();
      showToast(state.largeText ? t("toastLargeTextOn") : t("toastLargeTextOff"));
    });

    // Help buttons (No Fear Mode)
    [els.headerHelpBtn, els.screen1HelpBtn, els.screen2HelpBtn, els.screen3HelpBtn].forEach((btn) => {
      btn.addEventListener("click", openHelpModal);
    });
    els.closeHelpModalBtn.addEventListener("click", closeHelpModal);
    els.readHelpAloudBtn.addEventListener("click", () => {
      const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
      const key = state.currentScreen === 3 && state.showingTicket ? "ticket" : state.currentScreen;
      const text = `${t("helpModalTitle")} ${t("helpReassurance")} ${dict.helpSteps[key].join(" ")}`;
      speakText(text);
    });

    // Close modals on backdrop click or Escape
    [els.helpModal, els.confirmCheckModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          stopSpeaking();
          modal.hidden = true;
        }
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        stopSpeaking();
        els.helpModal.hidden = true;
        els.confirmCheckModal.hidden = true;
        closeAllCityDropdowns();
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".combobox-wrap")) {
        closeAllCityDropdowns();
      }
    });

    // City dropdown comboboxes (arrow always shows all cities)
    bindCityCombobox(els.fromStation, els.fromArrowBtn, els.fromStationList);
    bindCityCombobox(els.toStation, els.toArrowBtn, els.toStationList);

    // Screen 1: Read greeting aloud
    els.readWelcomeBtn.addEventListener("click", () => {
      speakText(`${t("greeting")} ${t("greetingSub")}`);
    });

    // Screen 1: Big voice journey button
    els.voiceJourneyBtn.addEventListener("click", () => {
      startVoiceInput(els.voiceJourneyBtn, (transcript) => {
        const parsed = parseJourneyPhrase(transcript);
        if (parsed && parsed.from && parsed.to) {
          els.fromStation.value = parsed.from;
          els.toStation.value = parsed.to;
          clearNotice(els.searchNotice);
          const msg = t("voiceJourneyParsed", parsed);
          els.voiceStatusText.textContent = msg;
          showToast(msg);
          speakText(msg);
        } else {
          const msg = t("voiceNoMatch", { text: transcript });
          els.voiceStatusText.textContent = msg;
          showToast(msg);
        }
      });
    });

    // Inline station mic buttons
    els.micFromBtn.addEventListener("click", () => {
      startVoiceInput(els.micFromBtn, (transcript) => {
        els.fromStation.value = normalizeStationName(transcript);
        clearNotice(els.searchNotice);
      });
    });
    els.micToBtn.addEventListener("click", () => {
      startVoiceInput(els.micToBtn, (transcript) => {
        els.toStation.value = normalizeStationName(transcript);
        clearNotice(els.searchNotice);
      });
    });

    // Swap stations
    els.swapStationsBtn.addEventListener("click", () => {
      const temp = els.fromStation.value;
      els.fromStation.value = els.toStation.value;
      els.toStation.value = temp;
      showToast(t("toastSwapped"));
    });

    // Quick-tap popular route chips
    els.popularRouteChips.querySelectorAll(".route-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const from = chip.getAttribute("data-from");
        const to = chip.getAttribute("data-to");
        els.fromStation.value = from;
        els.toStation.value = to;
        clearNotice(els.searchNotice);
        showToast(t("toastRouteSelected", { from, to }));
      });
    });

    // Quick date pills
    els.quickDateBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const offset = Number(btn.getAttribute("data-date-offset"));
        els.travelDate.value = formatDateISO(offset);
        syncDatePills();
        showToast(t("toastDateSelected"));
      });
    });
    els.travelDate.addEventListener("change", syncDatePills);

    // Search submit -> Screen 2
    els.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      stopSpeaking();
      const from = normalizeStationName(els.fromStation.value);
      const to = normalizeStationName(els.toStation.value);
      const date = els.travelDate.value;

      if (!from) {
        showGentleNotice(els.searchNotice, t("gentleMissingFrom"));
        els.fromStation.focus();
        speakText(t("gentleMissingFrom"));
        return;
      }
      if (!to) {
        showGentleNotice(els.searchNotice, t("gentleMissingTo"));
        els.toStation.focus();
        speakText(t("gentleMissingTo"));
        return;
      }
      if (from.toLowerCase() === to.toLowerCase()) {
        showGentleNotice(els.searchNotice, t("gentleSameStation"));
        els.toStation.focus();
        speakText(t("gentleSameStation"));
        return;
      }
      if (!date) {
        showGentleNotice(els.searchNotice, t("gentleMissingDate"));
        els.travelDate.focus();
        speakText(t("gentleMissingDate"));
        return;
      }

      clearNotice(els.searchNotice);
      state.from = from;
      state.to = to;
      state.date = date;
      els.fromStation.value = from;
      els.toStation.value = to;
      state.trains = generateSampleTrains(from, to);

      renderTrainList();
      goToScreen(2);
    });

    // View saved demo ticket shortcut
    els.viewSavedTicketBtn.addEventListener("click", () => {
      if (!state.confirmedBooking) return;
      renderConfirmedTicket(state.confirmedBooking);
      state.showingTicket = true;
      goToScreen(3);
      loadJourneyBuddy(state.confirmedBooking);
    });

    // Screen 2 controls
    els.backToSearchBtn.addEventListener("click", () => {
      stopSpeaking();
      goToScreen(1);
    });
    els.hearAllTrainsBtn.addEventListener("click", () => {
      const combined = state.trains.map(buildTrainSpeech).join(" ");
      speakText(combined);
    });

    // Screen 3 controls
    els.backToTrainsBtn.addEventListener("click", () => {
      stopSpeaking();
      goToScreen(2);
    });

    els.micNameBtn.addEventListener("click", () => {
      startVoiceInput(els.micNameBtn, (transcript) => {
        els.passengerName.value = transcript;
        clearNotice(els.confirmNotice);
      });
    });

    els.decTravellers.addEventListener("click", () => {
      if (state.travellers > 1) {
        state.travellers -= 1;
        renderBookingSummary();
      }
    });
    els.incTravellers.addEventListener("click", () => {
      if (state.travellers < 4) {
        state.travellers += 1;
        renderBookingSummary();
      }
    });

    els.hearBookingSummaryBtn.addEventListener("click", () => {
      speakText(buildBookingSummarySpeech(els.passengerName.value.trim()));
    });

    // Confirm My Ticket -> Open read-aloud double-check modal
    els.confirmTicketBtn.addEventListener("click", () => {
      const name = els.passengerName.value.trim();
      if (!name) {
        showGentleNotice(els.confirmNotice, t("gentleMissingName"));
        els.passengerName.focus();
        speakText(t("gentleMissingName"));
        return;
      }
      clearNotice(els.confirmNotice);
      state.passengerName = name;

      const total = state.selectedTrain.fare * state.travellers;
      els.finalCheckDetails.innerHTML = `
        <div><strong>${t("passengerLabel")}:</strong> ${escapeHtml(name)} (${state.travellers})</div>
        <div><strong>${t("summaryTrain")}:</strong> ${escapeHtml(state.selectedTrain.name)} (${escapeHtml(state.selectedTrain.number)})</div>
        <div><strong>${t("summaryDate")}:</strong> ${formatReadableDate(state.date)}</div>
        <div><strong>${t("summaryFrom")}:</strong> ${escapeHtml(state.selectedTrain.fromStation)} · ${escapeHtml(state.selectedTrain.depTime)}</div>
        <div><strong>${t("summaryTo")}:</strong> ${escapeHtml(state.selectedTrain.toStation)} · ${escapeHtml(state.selectedTrain.arrTime)}</div>
        <div><strong>${t("summaryTotalFare")}:</strong> ${formatRupees(total)}</div>
      `;

      els.confirmCheckModal.hidden = false;
      els.finalConfirmYesBtn.focus();
      speakText(buildBookingSummarySpeech(name));
    });

    els.finalConfirmCancelBtn.addEventListener("click", () => {
      stopSpeaking();
      els.confirmCheckModal.hidden = true;
    });

    // Finalize Demo Booking -> Show Sample Ticket inside Screen 3
    els.finalConfirmYesBtn.addEventListener("click", () => {
      stopSpeaking();
      els.confirmCheckModal.hidden = true;

      const booking = {
        bookingId: generateBookingId(),
        passengerName: state.passengerName,
        travellers: state.travellers,
        trainName: state.selectedTrain.name,
        trainNumber: state.selectedTrain.number,
        fromStation: state.selectedTrain.fromStation,
        toStation: state.selectedTrain.toStation,
        depTime: state.selectedTrain.depTime,
        arrTime: state.selectedTrain.arrTime,
        duration: state.selectedTrain.duration,
        date: state.date,
        totalFare: state.selectedTrain.fare * state.travellers,
        createdAt: new Date().toISOString()
      };

      state.confirmedBooking = booking;
      try {
        localStorage.setItem(STORAGE_KEYS.lastBooking, JSON.stringify(booking));
      } catch (err) {
        // Ignore storage quota issues
      }

      renderConfirmedTicket(booking);
      state.showingTicket = true;
      els.bookingFormView.hidden = true;
      els.ticketSuccessView.hidden = false;
      els.savedBookingBanner.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      speakText(t("successHeadline"));
      loadJourneyBuddy(booking);
    });

    // Ticket actions
    els.hearTicketBtn.addEventListener("click", () => {
      const b = state.confirmedBooking;
      if (!b) return;
      const msg =
        state.lang === "hi"
          ? `${t("successHeadline")} डेमो बुकिंग आईडी ${b.bookingId}। यात्री ${b.passengerName}। ट्रेन ${b.trainName}, ${b.fromStation} से ${b.toStation}, तारीख ${formatReadableDate(b.date)}। कुल नमूना किराया ${b.totalFare} रुपये। यह केवल अभ्यास डेमो टिकट है।`
          : `${t("successHeadline")} Demo Booking ID ${b.bookingId}. Passenger ${b.passengerName}. Train ${b.trainName}, from ${b.fromStation} to ${b.toStation}, on ${formatReadableDate(b.date)}. Total sample fare ${b.totalFare} rupees. This is a prototype demo ticket only.`;
      speakText(msg);
    });

    els.printTicketBtn.addEventListener("click", () => {
      window.print();
    });

    els.newJourneyBtn.addEventListener("click", () => {
      stopSpeaking();
      state.showingTicket = false;
      state.travellers = 1;
      els.passengerName.value = "";
      goToScreen(1);
    });
  }

  /* -------------------------------------------------------------------
     13. RailSaathi AI Companion & Your Journey Buddy (Gemini Backend)
     ------------------------------------------------------------------- */
  const aiState = {
    open: false,
    lang: state.lang,
    configured: false,
    micPermissionConfirmed: false,
    isSending: false,
    history: [], // Kept only in memory for this session
    latestBuddyGuide: null
  };

  function getAiSpeechLang() {
    if (aiState.lang === "hi") return "hi-IN";
    if (aiState.lang === "as") return "as-IN";
    return "en-IN";
  }

  function buildSafeBookingContext() {
    // Sends ONLY non-sensitive booking context (no passenger name or PII)
    return {
      screen: state.currentScreen,
      showingTicket: state.showingTicket,
      from: els.fromStation ? els.fromStation.value.trim() : state.from,
      to: els.toStation ? els.toStation.value.trim() : state.to,
      date: els.travelDate ? els.travelDate.value : state.date,
      todayDate: formatDateISO(0),
      tomorrowDate: formatDateISO(1),
      dayAfterDate: formatDateISO(2),
      availableTrains: (state.trains || []).slice(0, 3).map((tr) => ({
        id: tr.id,
        name: tr.name,
        number: tr.number,
        depTime: tr.depTime,
        arrTime: tr.arrTime,
        duration: tr.duration,
        fare: tr.fare,
        recommended: tr.recommended
      })),
      selectedTrain: state.selectedTrain
        ? {
            id: state.selectedTrain.id,
            name: state.selectedTrain.name,
            number: state.selectedTrain.number,
            depTime: state.selectedTrain.depTime,
            arrTime: state.selectedTrain.arrTime,
            duration: state.selectedTrain.duration,
            fare: state.selectedTrain.fare
          }
        : null,
      travellers: state.travellers
    };
  }

  async function checkAiHealth() {
    if (!els.aiStatusBadge) return;
    try {
      const res = await fetch("/api/health", { method: "GET" });
      if (!res.ok) throw new Error("not ok");
      const data = await res.json();
      aiState.configured = Boolean(data.aiConfigured);
      els.aiStatusBadge.textContent = aiState.configured ? t("aiStatusReady") : t("aiStatusOffline");
      els.aiStatusBadge.classList.toggle("offline", !aiState.configured);
    } catch (err) {
      aiState.configured = false;
      els.aiStatusBadge.textContent = t("aiStatusOffline");
      els.aiStatusBadge.classList.add("offline");
    }
  }

  function appendAiMessage(role, text, suggestedAction) {
    const bubble = document.createElement("div");
    bubble.className = `ai-msg ${role}`;

    const textEl = document.createElement("div");
    textEl.textContent = text;
    bubble.appendChild(textEl);

    if (role === "assistant") {
      const actionsRow = document.createElement("div");
      actionsRow.className = "ai-msg-actions";

      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "ai-speak-btn";
      speakBtn.innerHTML = `🔊 ${t("aiSpeakThis")}`;
      speakBtn.addEventListener("click", () => {
        speakText(text, undefined, aiState.lang);
      });
      actionsRow.appendChild(speakBtn);

      if (suggestedAction && suggestedAction.type && suggestedAction.type !== "none") {
        const actionBtn = document.createElement("button");
        actionBtn.type = "button";
        actionBtn.className = "ai-action-btn";
        actionBtn.textContent =
          suggestedAction.confirmation_label ||
          (suggestedAction.type === "select_train"
            ? t("chooseThisTrain")
            : t("findMyTrain"));
        actionBtn.addEventListener("click", () => {
          applyAiSuggestedAction(suggestedAction);
          actionBtn.disabled = true;
          actionBtn.textContent = `✓ ${t("aiActionApplied")}`;
        });
        actionsRow.appendChild(actionBtn);
      }

      bubble.appendChild(actionsRow);
    }

    els.aiMessages.appendChild(bubble);
    els.aiMessages.scrollTop = els.aiMessages.scrollHeight;
  }

  function showAiTyping() {
    const typing = document.createElement("div");
    typing.className = "ai-msg assistant";
    typing.id = "aiTypingIndicator";
    typing.innerHTML = `<div class="ai-typing" aria-label="Thinking"><span></span><span></span><span></span></div>`;
    els.aiMessages.appendChild(typing);
    els.aiMessages.scrollTop = els.aiMessages.scrollHeight;
  }

  function removeAiTyping() {
    const el = document.getElementById("aiTypingIndicator");
    if (el) el.remove();
  }

  function applyAiSuggestedAction(action) {
    if (!action || !action.type) return;

    if (action.type === "fill_search" || action.type === "search_trains") {
      if (action.from) {
        els.fromStation.value = normalizeStationName(action.from);
      }
      if (action.to) {
        els.toStation.value = normalizeStationName(action.to);
      }
      if (action.date && /^\d{4}-\d{2}-\d{2}$/.test(action.date)) {
        els.travelDate.value = action.date;
        syncDatePills();
      }
      clearNotice(els.searchNotice);

      if (action.type === "search_trains") {
        const from = normalizeStationName(els.fromStation.value);
        const to = normalizeStationName(els.toStation.value);
        const date = els.travelDate.value;
        if (from && to && date && from.toLowerCase() !== to.toLowerCase()) {
          state.from = from;
          state.to = to;
          state.date = date;
          state.trains = generateSampleTrains(from, to);
          renderTrainList();
          goToScreen(2);
          showToast(t("toastRouteSelected", { from, to }));
          return;
        }
      }
      showToast(t("aiActionApplied"));
      return;
    }

    if (action.type === "select_train" && action.train_id) {
      const match = state.trains.find((tr) => tr.id === action.train_id);
      if (!match) return;
      state.selectedTrain = match;
      state.showingTicket = false;
      clearNotice(els.confirmNotice);
      renderBookingSummary();
      goToScreen(3);
      showToast(`${match.name} (${match.number})`);
    }
  }

  function resetAiChat() {
    stopSpeaking();
    aiState.history = [];
    els.aiMessages.innerHTML = "";
    appendAiMessage("assistant", t("aiGreeting"));
  }

  function openAiPanel() {
    aiState.open = true;
    els.aiChatPanel.hidden = false;
    els.aiFabBtn.setAttribute("aria-expanded", "true");
    if (els.aiMessages.children.length === 0) {
      resetAiChat();
    }
    els.aiTextInput.focus();
  }

  function closeAiPanel() {
    stopListening();
    stopSpeaking();
    aiState.open = false;
    els.aiChatPanel.hidden = true;
    els.aiFabBtn.setAttribute("aria-expanded", "false");
  }

  function buildOfflineContextualReply(message) {
    const lower = message.toLowerCase();
    const screen = state.currentScreen;
    if (lower.includes("waiting")) {
      return aiState.lang === "hi"
        ? "वेटिंग लिस्ट का मतलब है कि अभी पक्की सीट खाली नहीं है। जब कोई टिकट रद्द होता है, तो आपका नंबर आगे बढ़ता है।"
        : "A waiting list means no confirmed seat is free right now. If another passenger cancels, your ticket moves up toward confirmation.";
    }
    if (lower.includes("after booking")) {
      return aiState.lang === "hi"
        ? "टिकट कन्फर्म होने के बाद जर्नी बडी गाइड देखें, पहचान पत्र साथ रखें और प्रस्थान से लगभग 45–60 मिनट पहले स्टेशन पहुँचें।"
        : "After booking, check Your Journey Buddy guide below your ticket, carry an original photo ID, and try to reach the station 45–60 minutes early.";
    }
    if (screen === 2) {
      return aiState.lang === "hi"
        ? "इस पेज पर 3 सरल डेमो ट्रेनें हैं। नारंगी बैज वाली ट्रेन सबसे आरामदायक समय वाली है। 'विवरण सुनें' या 'यह ट्रेन चुनें' दबाएं।"
        : "On this page, you see 3 simple demo trains. The orange badge marks a comfortable timing. Tap 'Hear Details' to listen, or 'Choose This Train' when ready.";
    }
    if (screen === 3 && !state.showingTicket) {
      return aiState.lang === "hi"
        ? "यहाँ यात्री का पूरा नाम लिखें या बोलें, यात्रियों की संख्या चुनें, और 'मेरा टिकट पक्का करें' दबाएं।"
        : "Here, type or speak the passenger's full name, choose the number of travellers, and tap 'Confirm My Ticket'. We will read the details aloud first.";
    }
    if (screen === 3 && state.showingTicket) {
      return aiState.lang === "hi"
        ? "आपका डेमो टिकट तैयार है! आप इसे सुन सकते हैं, प्रिंट कर सकते हैं, या नीचे 'आपका जर्नी बडी' गाइड देख सकते हैं।"
        : "Your demo ticket is ready! You can listen to it, print it, or check Your Journey Buddy preparation guide right below.";
    }
    return aiState.lang === "hi"
      ? "शुरू करने के लिए 'कहाँ से' और 'कहाँ तक' स्टेशन चुनें (आप तीर दबाकर सभी शहर देख सकते हैं), तारीख चुनें, और 'मेरी ट्रेन खोजें' दबाएं।"
      : "To start, pick your From and To stations (click the arrow to see all cities), choose a travel date, and tap 'Find My Train'.";
  }

  async function sendAiMessage(rawMessage) {
    const message = String(rawMessage || "").trim();
    if (!message || aiState.isSending) return;

    appendAiMessage("user", message);
    aiState.history.push({ role: "user", text: message });
    els.aiTextInput.value = "";

    aiState.isSending = true;
    els.aiSendBtn.disabled = true;
    showAiTyping();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          language: aiState.lang,
          context: buildSafeBookingContext(),
          history: aiState.history.slice(-8)
        })
      });

      const data = await response.json();
      removeAiTyping();

      if (data && data.reply) {
        appendAiMessage("assistant", data.reply, data.suggested_action);
        aiState.history.push({ role: "assistant", text: data.reply });
      } else {
        const fallback = buildOfflineContextualReply(message);
        appendAiMessage("assistant", fallback);
        aiState.history.push({ role: "assistant", text: fallback });
      }
    } catch (err) {
      removeAiTyping();
      const fallback = buildOfflineContextualReply(message);
      appendAiMessage("assistant", fallback);
      aiState.history.push({ role: "assistant", text: fallback });
    } finally {
      aiState.isSending = false;
      els.aiSendBtn.disabled = false;
      els.aiTextInput.focus();
    }
  }

  function startAiMicListening() {
    const Recognition = getSpeechRecognition();
    if (!Recognition) {
      showToast(t("toastVoiceUnsupported"));
      appendAiMessage("assistant", t("toastVoiceUnsupported"));
      return;
    }

    stopSpeaking();
    stopListening();

    const recognition = new Recognition();
    recognition.lang = getAiSpeechLang();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    activeRecognition = recognition;

    els.aiMicBtn.classList.add("is-listening");
    els.aiMicBtn.setAttribute("aria-pressed", "true");
    showToast(t("voiceListening"));

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      els.aiTextInput.value = transcript;
      if (transcript) {
        sendAiMessage(transcript);
      }
    };

    recognition.onerror = () => {
      showToast(t("voiceStopped"));
    };

    recognition.onend = () => {
      els.aiMicBtn.classList.remove("is-listening");
      els.aiMicBtn.setAttribute("aria-pressed", "false");
      activeRecognition = null;
    };

    try {
      recognition.start();
    } catch (err) {
      els.aiMicBtn.classList.remove("is-listening");
      els.aiMicBtn.setAttribute("aria-pressed", "false");
    }
  }

  function buildLocalJourneyBuddy(booking) {
    if (state.lang === "hi") {
      return {
        greeting: `${booking.fromStation} से ${booking.toStation} की आपकी डेमो यात्रा की शुभकामनाएँ! तैयारी के लिए यह सरल गाइड देखें।`,
        before_leaving: [
          `अपनी ट्रेन का नाम व नंबर साथ रखें: ${booking.trainName} (${booking.trainNumber})।`,
          "आराम से निकलने के लिए समय से पहले तैयार हो जाएं।",
          "अपनी रोज़ की दवाइयाँ, चश्मा और पानी की बोतल पैक कर लें।"
        ],
        documents: [
          "एक असली सरकारी पहचान पत्र (आधार, वोटर आईडी या पासपोर्ट) रखें।",
          "इस डेमो टिकट की कॉपी या फोटो साथ रखें (केवल अभ्यास के लिए)।",
          "परिवार के किसी सदस्य का फोन नंबर कागज़ पर लिखकर रखें।"
        ],
        station_guidance: [
          `प्रस्थान (${booking.depTime}) से 45–60 मिनट पहले स्टेशन पहुँचने की कोशिश करें।`,
          "डिस्प्ले बोर्ड पर ट्रेन नंबर देखकर अपना प्लेटफॉर्म और कोच जांचें।",
          "मदद चाहिए तो 'May I Help You' काउंटर या रेलवे स्टाफ से पूछें।"
        ],
        senior_tips: [
          "आरामदायक जूते और हल्के कपड़े पहनें।",
          "दवा और पहचान पत्र आसानी से मिलने वाली जेब में रखें।",
          "चढ़ते समय जल्दबाज़ी न करें।"
        ],
        checklist: [
          "पहचान पत्र और टिकट कॉपी",
          "रोज़ की दवाइयाँ और चश्मा",
          "पानी की बोतल और हल्का नाश्ता",
          "फोन और चार्जर (पूरी बैटरी)",
          "आपातकालीन फोन नंबर की पर्ची"
        ]
      };
    }

    return {
      greeting: `Wishing you a calm, comfortable journey from ${booking.fromStation} to ${booking.toStation}! Here is your simple preparation guide.`,
      before_leaving: [
        `Keep your train details handy: ${booking.trainName} (${booking.trainNumber}).`,
        "Start getting ready early so you never have to rush.",
        "Pack your daily medicines, spectacles, water bottle, and a light snack."
      ],
      documents: [
        "Carry one original photo ID (Aadhaar Card, Voter ID, or Passport).",
        "Keep a printed copy or photo of your ticket (this one is a demo practice ticket).",
        "Write a family member's phone number on a small paper slip in your pocket."
      ],
      station_guidance: [
        `Try to reach ${booking.fromStation} station about 45–60 minutes before ${booking.depTime}.`,
        "Check the station board or announcements for your exact platform and coach.",
        "Ask at the 'May I Help You' desk if you need a wheelchair, battery car, or porter."
      ],
      senior_tips: [
        "Wear comfortable shoes and easy-to-move-in clothing.",
        "Keep your ID and water in an easy-to-reach side pocket.",
        "Take your time while boarding and ask staff if you need a hand."
      ],
      checklist: [
        "Photo ID card and ticket copy",
        "Daily medicines and spectacles",
        "Water bottle and light snacks",
        "Phone charger and full battery",
        "Emergency family contact note"
      ]
    };
  }

  function renderJourneyBuddy(guide) {
    aiState.latestBuddyGuide = guide;
    const renderItems = (arr) =>
      (arr || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    const checklistHtml = (guide.checklist || [])
      .map(
        (item, idx) => `
        <li>
          <label class="buddy-check-item" for="buddyCheck_${idx}">
            <input type="checkbox" id="buddyCheck_${idx}" />
            <span>${escapeHtml(item)}</span>
          </label>
        </li>
      `
      )
      .join("");

    els.journeyBuddyContent.innerHTML = `
      <p class="buddy-greeting">${escapeHtml(guide.greeting || "")}</p>
      <div class="buddy-grid">
        <div class="buddy-block">
          <h3>🏠 ${t("buddyBeforeLeaving")}</h3>
          <ul class="buddy-list">${renderItems(guide.before_leaving)}</ul>
        </div>
        <div class="buddy-block">
          <h3>🪪 ${t("buddyDocuments")}</h3>
          <ul class="buddy-list">${renderItems(guide.documents)}</ul>
        </div>
        <div class="buddy-block">
          <h3>🚉 ${t("buddyStationGuidance")}</h3>
          <ul class="buddy-list">${renderItems(guide.station_guidance)}</ul>
        </div>
        <div class="buddy-block">
          <h3>💚 ${t("buddySeniorTips")}</h3>
          <ul class="buddy-list">${renderItems(guide.senior_tips)}</ul>
        </div>
      </div>
      <div class="buddy-checklist-box">
        <h3>✅ ${t("buddyChecklist")}</h3>
        <ul class="buddy-checklist">${checklistHtml}</ul>
      </div>
    `;

    els.journeyBuddyContent.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.addEventListener("change", () => {
        box.closest(".buddy-check-item").classList.toggle("is-checked", box.checked);
      });
    });
  }

  async function loadJourneyBuddy(booking) {
    if (!booking || !els.journeyBuddyContent) return;
    els.journeyBuddyContent.innerHTML = `<p class="buddy-loading">${t("buddyLoading")}</p>`;

    try {
      // Do NOT send passengerName or personal info to the AI backend
      const res = await fetch("/api/journey-buddy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trainName: booking.trainName,
          trainNumber: booking.trainNumber,
          fromStation: booking.fromStation,
          toStation: booking.toStation,
          depTime: booking.depTime,
          arrTime: booking.arrTime,
          duration: booking.duration,
          date: formatReadableDate(booking.date),
          travellers: booking.travellers,
          language: state.lang
        })
      });
      if (!res.ok) throw new Error("buddy error");
      const data = await res.json();
      renderJourneyBuddy(data.guide || buildLocalJourneyBuddy(booking));
    } catch (err) {
      renderJourneyBuddy(buildLocalJourneyBuddy(booking));
    }
  }

  function bindAiEvents() {
    els.aiFabBtn.addEventListener("click", () => {
      if (aiState.open) {
        closeAiPanel();
      } else {
        openAiPanel();
      }
    });
    els.aiCloseBtn.addEventListener("click", closeAiPanel);
    els.aiClearBtn.addEventListener("click", resetAiChat);
    els.aiStopSpeechBtn.addEventListener("click", stopSpeaking);

    els.aiLangSelect.value = state.lang;
    els.aiLangSelect.addEventListener("change", () => {
      aiState.lang = els.aiLangSelect.value;
      stopSpeaking();
    });

    els.aiChatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendAiMessage(els.aiTextInput.value);
    });

    document.querySelectorAll(".ai-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const prompt = chip.textContent.trim() || chip.getAttribute("data-ai-prompt");
        sendAiMessage(prompt);
      });
    });

    els.aiMicBtn.addEventListener("click", () => {
      if (activeRecognition) {
        stopListening();
        return;
      }
      if (!aiState.micPermissionConfirmed) {
        els.aiMicPermissionBanner.hidden = false;
        return;
      }
      startAiMicListening();
    });

    els.aiMicAllowBtn.addEventListener("click", () => {
      aiState.micPermissionConfirmed = true;
      els.aiMicPermissionBanner.hidden = true;
      startAiMicListening();
    });

    els.aiMicCancelBtn.addEventListener("click", () => {
      els.aiMicPermissionBanner.hidden = true;
    });

    els.hearJourneyBuddyBtn.addEventListener("click", () => {
      const g = aiState.latestBuddyGuide;
      if (!g) return;
      const parts = [
        g.greeting,
        ...g.before_leaving,
        ...g.documents,
        ...g.station_guidance,
        ...g.senior_tips
      ].filter(Boolean);
      speakText(parts.join(" "));
    });

    els.stopBuddySpeechBtn.addEventListener("click", stopSpeaking);
  }

  /* -------------------------------------------------------------------
     14. Initialize App
     ------------------------------------------------------------------- */
  function init() {
    populateStationSuggestions();
    els.travelDate.min = formatDateISO(0);
    els.travelDate.value = formatDateISO(1); // Default to Tomorrow
    syncDatePills();
    applyTextSize();
    applyLanguage();
    checkSavedBooking();
    bindEvents();
    bindAiEvents();
    checkAiHealth();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
