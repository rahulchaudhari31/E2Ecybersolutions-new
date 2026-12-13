(function () {
  "use strict";

  if (window.__E2E_CHATBOT_LOADED__) return;
  window.__E2E_CHATBOT_LOADED__ = true;

  var DEFAULTS = {
    apiUrl: "/api/chat",
    botName: "E2E Assistant",
    company: {
      name: "E2E Cyber Solutions",
      phone: "0121 271 0369",
      email: "info@e2ecybersolutions.com",
    },
    autoOpen: true,
    autoOpenDelay: 1500,
  };

  var userConfig = window.CHATBOT_CONFIG || {};
  var config = {
    apiUrl: userConfig.apiUrl || DEFAULTS.apiUrl,
    botName: userConfig.botName || DEFAULTS.botName,
    company: userConfig.company || DEFAULTS.company,
    autoOpen:
      typeof userConfig.autoOpen === "boolean"
        ? userConfig.autoOpen
        : DEFAULTS.autoOpen,
    autoOpenDelay:
      typeof userConfig.autoOpenDelay === "number"
        ? userConfig.autoOpenDelay
        : DEFAULTS.autoOpenDelay,
  };

  var companyObj =
    typeof config.company === "string"
      ? { name: config.company }
      : config.company;
  var companyName = companyObj.name || "E2E Cyber Solutions";
  var companyPhone = companyObj.phone || "0121 271 0369";
  var companyEmail = companyObj.email || "info@e2ecybersolutions.com";

  var STORE = {
    lang: "e2e-chatbot:lang",
    name: "e2e-chatbot:name",
    messages: "e2e-chatbot:messages",
    chips: "e2e-chatbot:chips",
    auto: "e2e-chatbot:auto-opened",
    speaker: "e2e-chatbot:speaker",
    awaitName: "e2e-chatbot:await-name",
  };

  function readSession(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeSession(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (error) {
      /* storage can be unavailable in private mode */
    }
  }

  function removeSession(key) {
    try {
      window.sessionStorage.removeItem(key);
    } catch (error) {
      /* ignore */
    }
  }

  var SPEECH_LANG = { en: "en-IN", mr: "mr-IN", hi: "hi-IN" };

  var I18N = {
    en: {
      langQuestion: "Hi! Which language would you like to talk in?",
      langSub: "Choose a language to start. You can change it any time.",
      langFoot:
        "Voice input and read-aloud use your device's speech features. Read-aloud is on by default.",
      englishNative: "English",
      englishLabel: "English",
      marathiNative: "à¤®à¤°à¤¾à¤ à¥€",
      marathiLabel: "Marathi",
      hindiNative: "à¤¹à¤¿à¤‚à¤¦à¥€",
      hindiLabel: "Hindi",
      welcome:
        "Welcome to {company}! I'm your virtual assistant. How can I help you today?",
      chips: [
        "Our services",
        "Get a free quote",
        "Contact details",
        "Cyber security help",
      ],
      placeholder: "Type your message...",
      send: "Send message",
      micStart: "Start hands-free voice input",
      micStop: "Stop voice input",
      speakerOn: "Turn off read-aloud",
      speakerOff: "Turn on read-aloud",
      changeLang: "Change language",
      close: "Close chat",
      listen: "Listen",
      listening: "Listening...",
      micUnsupported:
        "Voice input isn't supported in this browser. Please type your message instead.",
      micDenied:
        "Microphone access was blocked. Please allow microphone permission in your browser settings, or type your message.",
      micNoSpeech:
        "I couldn't hear anything, so voice input has stopped. Please try again or type your message.",
      micError:
        "Voice input stopped unexpectedly. Please try again or type your message.",
      langChanged:
        "Language changed to English. What would you like to know about {company}?",
      error:
        "Sorry, I don't have that information right now. Please get in touch with us on {phone} or email {email} and our team will be happy to help.",
      typing: "Assistant is typing",
      noticeLabel: "Notice",
    },
    mr: {
      langQuestion: "à¤¨à¤®à¤¸à¥à¤•à¤¾à¤°! à¤†à¤ªà¤²à¥à¤¯à¤¾à¤²à¤¾ à¤•à¥‹à¤£à¤¤à¥à¤¯à¤¾ à¤­à¤¾à¤·à¥‡à¤¤ à¤¬à¥‹à¤²à¤¾à¤¯à¤šà¥‡ à¤†à¤¹à¥‡?",
      langSub: "à¤¸à¥à¤°à¥‚ à¤•à¤°à¤£à¥à¤¯à¤¾à¤¸à¤¾à¤ à¥€ à¤­à¤¾à¤·à¤¾ à¤¨à¤¿à¤µà¤¡à¤¾. à¤†à¤ªà¤£ à¤¨à¤‚à¤¤à¤° à¤•à¤§à¥€à¤¹à¥€ à¤­à¤¾à¤·à¤¾ à¤¬à¤¦à¤²à¥‚ à¤¶à¤•à¤¤à¤¾.",
      langFoot:
        "à¤µà¥à¤¹à¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤†à¤£à¤¿ à¤µà¤¾à¤šà¤¨ à¤†à¤ªà¤²à¥à¤¯à¤¾ à¤¡à¤¿à¤µà¥à¤¹à¤¾à¤‡à¤¸à¤šà¥à¤¯à¤¾ à¤¸à¥à¤ªà¥€à¤š à¤¸à¥à¤µà¤¿à¤§à¤¾ à¤µà¤¾à¤ªà¤°à¤¤à¥‡. à¤µà¤¾à¤šà¤¨ à¤¸à¥à¤°à¥à¤µà¤¾à¤¤à¥€à¤²à¤¾ à¤¸à¥à¤°à¥‚ à¤…à¤¸à¤¤à¥‡.",
      englishNative: "English",
      englishLabel: "à¤‡à¤‚à¤—à¥à¤°à¤œà¥€",
      marathiNative: "à¤®à¤°à¤¾à¤ à¥€",
      marathiLabel: "à¤®à¤°à¤¾à¤ à¥€",
      hindiNative: "à¤¹à¤¿à¤‚à¤¦à¥€",
      hindiLabel: "à¤¹à¤¿à¤‚à¤¦à¥€",
      welcome:
        "{company} à¤®à¤§à¥à¤¯à¥‡ à¤†à¤ªà¤²à¥‡ à¤¸à¥à¤µà¤¾à¤—à¤¤ à¤†à¤¹à¥‡! à¤®à¥€ à¤†à¤ªà¤²à¤¾ à¤µà¥à¤¹à¤°à¥à¤šà¥à¤¯à¥à¤…à¤² à¤¸à¤¹à¤¾à¤¯à¥à¤¯à¤• à¤†à¤¹à¥‡. à¤®à¥€ à¤†à¤œ à¤†à¤ªà¤²à¥€ à¤•à¤¶à¥€ à¤®à¤¦à¤¤ à¤•à¤°à¥‚ à¤¶à¤•à¤¤à¥‹?",
      chips: [
        "à¤†à¤®à¤šà¥à¤¯à¤¾ à¤¸à¥‡à¤µà¤¾",
        "à¤®à¥‹à¤«à¤¤ à¤•à¥‹à¤Ÿà¥‡à¤¶à¤¨ à¤®à¤¿à¤³à¤µà¤¾",
        "à¤¸à¤‚à¤ªà¤°à¥à¤• à¤¤à¤ªà¤¶à¥€à¤²",
        "à¤¸à¤¾à¤¯à¤¬à¤° à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤®à¤¦à¤¤",
      ],
      placeholder: "à¤†à¤ªà¤²à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤²à¤¿à¤¹à¤¾...",
      send: "à¤¸à¤‚à¤¦à¥‡à¤¶ à¤ªà¤¾à¤ à¤µà¤¾",
      micStart: "à¤¹à¤à¤¡à¥à¤¸-à¤«à¥à¤°à¥€ à¤µà¥à¤¹à¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¸à¥à¤°à¥‚ à¤•à¤°à¤¾",
      micStop: "à¤µà¥à¤¹à¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¥à¤¾à¤‚à¤¬à¤µà¤¾",
      speakerOn: "à¤µà¤¾à¤šà¤¨ à¤¬à¤‚à¤¦ à¤•à¤°à¤¾",
      speakerOff: "à¤µà¤¾à¤šà¤¨ à¤¸à¥à¤°à¥‚ à¤•à¤°à¤¾",
      changeLang: "à¤­à¤¾à¤·à¤¾ à¤¬à¤¦à¤²à¤¾",
      close: "à¤šà¥…à¤Ÿ à¤¬à¤‚à¤¦ à¤•à¤°à¤¾",
      listen: "à¤à¤•à¤¾",
      listening: "à¤à¤•à¤¤ à¤†à¤¹à¥‡...",
      micUnsupported:
        "à¤¯à¤¾ à¤¬à¥à¤°à¤¾à¤‰à¤à¤°à¤®à¤§à¥à¤¯à¥‡ à¤µà¥à¤¹à¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¸à¤®à¤°à¥à¤¥à¤¿à¤¤ à¤¨à¤¾à¤¹à¥€. à¤•à¥ƒà¤ªà¤¯à¤¾ à¤†à¤ªà¤²à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.",
      micDenied:
        "à¤®à¤¾à¤¯à¤•à¥à¤°à¥‹à¤«à¥‹à¤¨à¤šà¥€ à¤ªà¤°à¤µà¤¾à¤¨à¤—à¥€ à¤¨à¤¾à¤•à¤¾à¤°à¤²à¥€ à¤—à¥‡à¤²à¥€. à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¬à¥à¤°à¤¾à¤‰à¤à¤° à¤¸à¥‡à¤Ÿà¤¿à¤‚à¤—à¥à¤œà¤®à¤§à¥à¤¯à¥‡ à¤®à¤¾à¤¯à¤•à¥à¤°à¥‹à¤«à¥‹à¤¨à¤šà¥€ à¤ªà¤°à¤µà¤¾à¤¨à¤—à¥€ à¤¦à¥à¤¯à¤¾ à¤•à¤¿à¤‚à¤µà¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.",
      micNoSpeech:
        "à¤®à¤²à¤¾ à¤•à¤¾à¤¹à¥€ à¤à¤•à¥‚ à¤†à¤²à¥‡ à¤¨à¤¾à¤¹à¥€, à¤®à¥à¤¹à¤£à¥‚à¤¨ à¤µà¥à¤¹à¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¥à¤¾à¤‚à¤¬à¤²à¥‡ à¤†à¤¹à¥‡. à¤•à¥ƒà¤ªà¤¯à¤¾ à¤ªà¥à¤¨à¥à¤¹à¤¾ à¤ªà¥à¤°à¤¯à¤¤à¥à¤¨ à¤•à¤°à¤¾ à¤•à¤¿à¤‚à¤µà¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.",
      micError:
        "à¤µà¥à¤¹à¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤…à¤šà¤¾à¤¨à¤• à¤¥à¤¾à¤‚à¤¬à¤²à¥‡. à¤•à¥ƒà¤ªà¤¯à¤¾ à¤ªà¥à¤¨à¥à¤¹à¤¾ à¤ªà¥à¤°à¤¯à¤¤à¥à¤¨ à¤•à¤°à¤¾ à¤•à¤¿à¤‚à¤µà¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.",
      langChanged:
        "à¤­à¤¾à¤·à¤¾ à¤®à¤°à¤¾à¤ à¥€à¤®à¤§à¥à¤¯à¥‡ à¤¬à¤¦à¤²à¤²à¥€ à¤†à¤¹à¥‡. {company} à¤¬à¤¦à¥à¤¦à¤² à¤†à¤ªà¤²à¥à¤¯à¤¾à¤²à¤¾ à¤•à¤¾à¤¯ à¤œà¤¾à¤£à¥‚à¤¨ à¤˜à¥à¤¯à¤¾à¤¯à¤šà¥‡ à¤†à¤¹à¥‡?",
      error:
        "à¤•à¥à¤·à¤®à¤¸à¥à¤µ, à¤®à¤²à¤¾ à¤¸à¤¹à¤¾à¤¯à¥à¤¯à¤•à¤¾à¤¶à¥€ à¤¸à¤‚à¤ªà¤°à¥à¤• à¤¸à¤¾à¤§à¤¤à¤¾ à¤†à¤²à¤¾ à¤¨à¤¾à¤¹à¥€. à¤•à¥ƒà¤ªà¤¯à¤¾ à¤ªà¥à¤¨à¥à¤¹à¤¾ à¤ªà¥à¤°à¤¯à¤¤à¥à¤¨ à¤•à¤°à¤¾, à¤•à¤¿à¤‚à¤µà¤¾ {phone} à¤µà¤° à¤•à¥‰à¤² à¤•à¤°à¤¾ à¤•à¤¿à¤‚à¤µà¤¾ {email} à¤µà¤° à¤ˆà¤®à¥‡à¤² à¤•à¤°à¤¾.",
      typing: "à¤¸à¤¹à¤¾à¤¯à¥à¤¯à¤• à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¤ à¤†à¤¹à¥‡",
      noticeLabel: "à¤¸à¥‚à¤šà¤¨à¤¾",
    },
    hi: {
      langQuestion: "à¤¨à¤®à¤¸à¥à¤¤à¥‡! à¤†à¤ª à¤•à¤¿à¤¸ à¤­à¤¾à¤·à¤¾ à¤®à¥‡à¤‚ à¤¬à¤¾à¤¤ à¤•à¤°à¤¨à¤¾ à¤šà¤¾à¤¹à¥‡à¤‚à¤—à¥‡?",
      langSub: "à¤¶à¥à¤°à¥‚ à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤­à¤¾à¤·à¤¾ à¤šà¥à¤¨à¥‡à¤‚à¥¤ à¤†à¤ª à¤‡à¤¸à¥‡ à¤¬à¤¾à¤¦ à¤®à¥‡à¤‚ à¤•à¤­à¥€ à¤­à¥€ à¤¬à¤¦à¤² à¤¸à¤•à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤",
      langFoot:
        "à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤”à¤° à¤ªà¤¢à¤¼à¤•à¤° à¤¸à¥à¤¨à¤¾à¤¨à¤¾ à¤†à¤ªà¤•à¥‡ à¤¡à¤¿à¤µà¤¾à¤‡à¤¸ à¤•à¥€ à¤¸à¥à¤ªà¥€à¤š à¤¸à¥à¤µà¤¿à¤§à¤¾à¤“à¤‚ à¤•à¤¾ à¤‰à¤ªà¤¯à¥‹à¤— à¤•à¤°à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤ à¤ªà¤¢à¤¼à¤•à¤° à¤¸à¥à¤¨à¤¾à¤¨à¤¾ à¤¶à¥à¤°à¥‚ à¤®à¥‡à¤‚ à¤šà¤¾à¤²à¥‚ à¤°à¤¹à¤¤à¤¾ à¤¹à¥ˆà¥¤",
      englishNative: "English",
      englishLabel: "à¤…à¤‚à¤—à¥à¤°à¥‡à¤œà¤¼à¥€",
      marathiNative: "à¤®à¤°à¤¾à¤ à¥€",
      marathiLabel: "à¤®à¤°à¤¾à¤ à¥€",
      hindiNative: "à¤¹à¤¿à¤‚à¤¦à¥€",
      hindiLabel: "à¤¹à¤¿à¤‚à¤¦à¥€",
      welcome:
        "{company} à¤®à¥‡à¤‚ à¤†à¤ªà¤•à¤¾ à¤¸à¥à¤µà¤¾à¤—à¤¤ à¤¹à¥ˆ! à¤®à¥ˆà¤‚ à¤†à¤ªà¤•à¤¾ à¤µà¤°à¥à¤šà¥à¤…à¤² à¤¸à¤¹à¤¾à¤¯à¤• à¤¹à¥‚à¤à¥¤ à¤†à¤œ à¤®à¥ˆà¤‚ à¤†à¤ªà¤•à¥€ à¤•à¥ˆà¤¸à¥‡ à¤®à¤¦à¤¦ à¤•à¤° à¤¸à¤•à¤¤à¤¾ à¤¹à¥‚à¤?",
      chips: [
        "à¤¹à¤®à¤¾à¤°à¥€ à¤¸à¥‡à¤µà¤¾à¤à¤",
        "à¤®à¥à¤«à¤¼à¥à¤¤ à¤•à¥‹à¤Ÿà¥‡à¤¶à¤¨ à¤ªà¤¾à¤à¤‚",
        "à¤¸à¤‚à¤ªà¤°à¥à¤• à¤µà¤¿à¤µà¤°à¤£",
        "à¤¸à¤¾à¤‡à¤¬à¤° à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾",
      ],
      placeholder: "à¤…à¤ªà¤¨à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤²à¤¿à¤–à¥‡à¤‚...",
      send: "à¤¸à¤‚à¤¦à¥‡à¤¶ à¤­à¥‡à¤œà¥‡à¤‚",
      micStart: "à¤¹à¥ˆà¤‚à¤¡à¥à¤¸-à¤«à¤¼à¥à¤°à¥€ à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¶à¥à¤°à¥‚ à¤•à¤°à¥‡à¤‚",
      micStop: "à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¬à¤‚à¤¦ à¤•à¤°à¥‡à¤‚",
      speakerOn: "à¤ªà¤¢à¤¼à¤•à¤° à¤¸à¥à¤¨à¤¾à¤¨à¤¾ à¤¬à¤‚à¤¦ à¤•à¤°à¥‡à¤‚",
      speakerOff: "à¤ªà¤¢à¤¼à¤•à¤° à¤¸à¥à¤¨à¤¾à¤¨à¤¾ à¤¶à¥à¤°à¥‚ à¤•à¤°à¥‡à¤‚",
      changeLang: "à¤­à¤¾à¤·à¤¾ à¤¬à¤¦à¤²à¥‡à¤‚",
      close: "à¤šà¥ˆà¤Ÿ à¤¬à¤‚à¤¦ à¤•à¤°à¥‡à¤‚",
      listen: "à¤¸à¥à¤¨à¥‡à¤‚",
      listening: "à¤¸à¥à¤¨ à¤°à¤¹à¤¾ à¤¹à¥ˆ...",
      micUnsupported:
        "à¤‡à¤¸ à¤¬à¥à¤°à¤¾à¤‰à¤œà¤¼à¤° à¤®à¥‡à¤‚ à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¸à¤®à¤°à¥à¤¥à¤¿à¤¤ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤…à¤ªà¤¨à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤",
      micDenied:
        "à¤®à¤¾à¤‡à¤•à¥à¤°à¥‹à¤«à¤¼à¥‹à¤¨ à¤•à¥€ à¤…à¤¨à¥à¤®à¤¤à¤¿ à¤…à¤¸à¥à¤µà¥€à¤•à¤¾à¤° à¤•à¤° à¤¦à¥€ à¤—à¤ˆà¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¬à¥à¤°à¤¾à¤‰à¤œà¤¼à¤° à¤¸à¥‡à¤Ÿà¤¿à¤‚à¤—à¥à¤¸ à¤®à¥‡à¤‚ à¤®à¤¾à¤‡à¤•à¥à¤°à¥‹à¤«à¤¼à¥‹à¤¨ à¤•à¥€ à¤…à¤¨à¥à¤®à¤¤à¤¿ à¤¦à¥‡à¤‚, à¤¯à¤¾ à¤…à¤ªà¤¨à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤",
      micNoSpeech:
        "à¤®à¥à¤à¥‡ à¤•à¥à¤› à¤¸à¥à¤¨à¤¾à¤ˆ à¤¨à¤¹à¥€à¤‚ à¤¦à¤¿à¤¯à¤¾, à¤‡à¤¸à¤²à¤¿à¤ à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¬à¤‚à¤¦ à¤¹à¥‹ à¤—à¤¯à¤¾ à¤¹à¥ˆà¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤«à¤¿à¤° à¤¸à¥‡ à¤ªà¥à¤°à¤¯à¤¾à¤¸ à¤•à¤°à¥‡à¤‚ à¤¯à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤",
      micError:
        "à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤…à¤šà¤¾à¤¨à¤• à¤¬à¤‚à¤¦ à¤¹à¥‹ à¤—à¤¯à¤¾à¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤«à¤¿à¤° à¤¸à¥‡ à¤ªà¥à¤°à¤¯à¤¾à¤¸ à¤•à¤°à¥‡à¤‚ à¤¯à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤",
      langChanged:
        "à¤­à¤¾à¤·à¤¾ à¤¹à¤¿à¤‚à¤¦à¥€ à¤®à¥‡à¤‚ à¤¬à¤¦à¤² à¤—à¤ˆ à¤¹à¥ˆà¥¤ {company} à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤†à¤ª à¤•à¥à¤¯à¤¾ à¤œà¤¾à¤¨à¤¨à¤¾ à¤šà¤¾à¤¹à¥‡à¤‚à¤—à¥‡?",
      error:
        "à¤•à¥à¤·à¤®à¤¾ à¤•à¤°à¥‡à¤‚, à¤®à¥ˆà¤‚ à¤¸à¤¹à¤¾à¤¯à¤• à¤¤à¤• à¤¨à¤¹à¥€à¤‚ à¤ªà¤¹à¥à¤à¤š à¤¸à¤•à¤¾à¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤«à¤¿à¤° à¤¸à¥‡ à¤ªà¥à¤°à¤¯à¤¾à¤¸ à¤•à¤°à¥‡à¤‚, à¤¯à¤¾ {phone} à¤ªà¤° à¤•à¥‰à¤² à¤•à¤°à¥‡à¤‚ à¤¯à¤¾ {email} à¤ªà¤° à¤ˆà¤®à¥‡à¤² à¤•à¤°à¥‡à¤‚à¥¤",
      typing: "à¤¸à¤¹à¤¾à¤¯à¤• à¤Ÿà¤¾à¤‡à¤ª à¤•à¤° à¤°à¤¹à¤¾ à¤¹à¥ˆ",
      noticeLabel: "à¤¸à¥‚à¤šà¤¨à¤¾",
    },
  };

  var I18N_EXTRA = {
    en: {
      welcomeNamed:
        "Welcome, {name}! Welcome to {company}. I'm your virtual assistant. How can I help you today?",
      voiceAutoNote:
        "Voice input starts automatically when your chat begins. Just speak, and your message sends when you pause.",
    },
    mr: {
      welcomeNamed:
        "\u0938\u094d\u0935\u093e\u0917\u0924 \u0906\u0939\u0947, {name}! {company} \u092e\u0927\u094d\u092f\u0947 \u0906\u092a\u0932\u0947 \u0938\u094d\u0935\u093e\u0917\u0924 \u0906\u0939\u0947. \u092e\u0940 \u0906\u092a\u0932\u093e \u0935\u094d\u0939\u0930\u094d\u091a\u094d\u092f\u0941\u0905\u0932 \u0938\u0939\u093e\u092f\u094d\u092f\u0915 \u0906\u0939\u0947. \u092e\u0940 \u0906\u091c \u0906\u092a\u0932\u0940 \u0915\u0936\u0940 \u092e\u0926\u0924 \u0915\u0930\u0942 \u0936\u0915\u0924\u094b?",
      voiceAutoNote:
        "\u091a\u0945\u091f \u0938\u0941\u0930\u0942 \u091d\u093e\u0932\u094d\u092f\u093e\u0935\u0930 \u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0906\u092a\u094b\u0906\u092a \u0938\u0941\u0930\u0942 \u0939\u094b\u0924\u0947. \u092b\u0915\u094d\u0924 \u092c\u094b\u0932\u093e, \u0906\u0923\u093f \u0925\u094b\u0921\u093e \u0935\u0947\u0933 \u0925\u093e\u0902\u092c\u0932\u094d\u092f\u093e\u0935\u0930 \u0938\u0902\u0926\u0947\u0936 \u092a\u093e\u0920\u0935\u0932\u093e \u091c\u093e\u0908\u0932.",
    },
    hi: {
      welcomeNamed:
        "\u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948, {name}! {company} \u092e\u0947\u0902 \u0906\u092a\u0915\u093e \u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948\u0964 \u092e\u0948\u0902 \u0906\u092a\u0915\u093e \u0935\u0930\u094d\u091a\u0941\u0905\u0932 \u0938\u0939\u093e\u092f\u0915 \u0939\u0942\u0901\u0964 \u0906\u091c \u092e\u0948\u0902 \u0906\u092a\u0915\u0940 \u0915\u0948\u0938\u0947 \u092e\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0942\u0901?",
      voiceAutoNote:
        "\u091a\u0948\u091f \u0936\u0941\u0930\u0942 \u0939\u094b\u0924\u0947 \u0939\u0940 \u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0905\u092a\u0928\u0947 \u0906\u092a \u0936\u0941\u0930\u0942 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948\u0964 \u092c\u0938 \u092c\u094b\u0932\u093f\u090f, \u0914\u0930 \u0925\u094b\u0921\u093c\u0940 \u0926\u0947\u0930 \u0930\u0941\u0915\u0928\u0947 \u092a\u0930 \u0938\u0902\u0926\u0947\u0936 \u092d\u0947\u091c \u0926\u093f\u092f\u093e \u091c\u093e\u090f\u0917\u093e\u0964",
    },
  };

  Object.keys(I18N_EXTRA).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(I18N_EXTRA[code]).forEach(function (key) {
      I18N[code][key] = I18N_EXTRA[code][key];
    });
  });

  var I18N_FIX = {
    en: {
      askName: "Before we begin, may I know your name?",
      nameAck: "Nice to meet you, {name}! How can I help you today?",
      onlineStatus: "Online",
      speaking: "Speaking",
    },
    mr: {
      langQuestion:
        "\u0928\u092e\u0938\u094d\u0915\u093e\u0930! \u0906\u092a\u0932\u094d\u092f\u093e\u0932\u093e \u0915\u094b\u0923\u0924\u094d\u092f\u093e \u092d\u093e\u0937\u0947\u0924 \u092c\u094b\u0932\u093e\u092f\u091a\u0947 \u0906\u0939\u0947?",
      langSub:
        "\u0938\u0941\u0930\u0942 \u0915\u0930\u0923\u094d\u092f\u093e\u0938\u093e\u0920\u0940 \u092d\u093e\u0937\u093e \u0928\u093f\u0935\u0921\u093e. \u0906\u092a\u0923 \u0928\u0902\u0924\u0930 \u0915\u0927\u0940\u0939\u0940 \u092d\u093e\u0937\u093e \u092c\u0926\u0932\u0942 \u0936\u0915\u0924\u093e.",
      langFoot:
        "\u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0906\u0923\u093f \u0935\u093e\u091a\u0928 \u0906\u092a\u0932\u094d\u092f\u093e \u0921\u093f\u0935\u094d\u0939\u093e\u0907\u0938\u091a\u094d\u092f\u093e \u0938\u094d\u092a\u0940\u091a \u0938\u0941\u0935\u093f\u0927\u093e \u0935\u093e\u092a\u0930\u0924\u0947. \u0935\u093e\u091a\u0928 \u0938\u0941\u0930\u0941\u0935\u093e\u0924\u0940\u0932\u093e\u091a \u0938\u0941\u0930\u0942 \u0905\u0938\u0924\u0947.",
      englishLabel: "\u0907\u0902\u0917\u094d\u0930\u091c\u0940",
      marathiNative: "\u092e\u0930\u093e\u0920\u0940",
      marathiLabel: "\u092e\u0930\u093e\u0920\u0940",
      hindiNative: "\u0939\u093f\u0902\u0926\u0940",
      hindiLabel: "\u0939\u093f\u0902\u0926\u0940",
      welcome:
        "{company} \u092e\u0927\u094d\u092f\u0947 \u0906\u092a\u0932\u0947 \u0938\u094d\u0935\u093e\u0917\u0924 \u0906\u0939\u0947! \u092e\u0940 \u0906\u092a\u0932\u093e \u0935\u094d\u0939\u0930\u094d\u091a\u094d\u092f\u0941\u0905\u0932 \u0938\u0939\u093e\u092f\u094d\u092f\u0915 \u0906\u0939\u0947. \u092e\u0940 \u0906\u091c \u0906\u092a\u0932\u0940 \u0915\u0936\u0940 \u092e\u0926\u0924 \u0915\u0930\u0942 \u0936\u0915\u0924\u094b?",
      chips: [
        "\u0906\u092e\u091a\u094d\u092f\u093e \u0938\u0947\u0935\u093e",
        "\u092e\u094b\u092b\u0924 \u0915\u094b\u091f\u0947\u0936\u0928 \u092e\u093f\u0933\u0935\u093e",
        "\u0938\u0902\u092a\u0930\u094d\u0915 \u0924\u092a\u0936\u0940\u0932",
        "\u0938\u093e\u092f\u092c\u0930 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u092e\u0926\u0924",
      ],
      placeholder:
        "\u0906\u092a\u0932\u093e \u0938\u0902\u0926\u0947\u0936 \u0932\u093f\u0939\u093e...",
      send: "\u0938\u0902\u0926\u0947\u0936 \u092a\u093e\u0920\u0935\u093e",
      micStart:
        "\u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0938\u0941\u0930\u0942 \u0915\u0930\u093e",
      micStop:
        "\u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0925\u093e\u0902\u092c\u0935\u093e",
      speakerOn: "\u0935\u093e\u091a\u0928 \u092c\u0902\u0926 \u0915\u0930\u093e",
      speakerOff: "\u0935\u093e\u091a\u0928 \u0938\u0941\u0930\u0942 \u0915\u0930\u093e",
      changeLang: "\u092d\u093e\u0937\u093e \u092c\u0926\u0932\u093e",
      close: "\u091a\u0945\u091f \u092c\u0902\u0926 \u0915\u0930\u093e",
      listen: "\u0910\u0915\u093e",
      listening: "\u0910\u0915\u0924 \u0906\u0939\u0947...",
      micUnsupported:
        "\u092f\u093e \u092c\u094d\u0930\u093e\u0909\u091d\u0930\u092e\u0927\u094d\u092f\u0947 \u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0938\u092e\u0930\u094d\u0925\u093f\u0924 \u0928\u093e\u0939\u0940. \u0915\u0943\u092a\u092f\u093e \u0906\u092a\u0932\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u093e.",
      micDenied:
        "\u092e\u093e\u092f\u0915\u094d\u0930\u094b\u092b\u094b\u0928\u091a\u0940 \u092a\u0930\u0935\u093e\u0928\u0917\u0940 \u0928\u093e\u0915\u093e\u0930\u0932\u0940 \u0917\u0947\u0932\u0940. \u0915\u0943\u092a\u092f\u093e \u092c\u094d\u0930\u093e\u0909\u091d\u0930 \u0938\u0947\u091f\u093f\u0902\u0917\u094d\u091c\u092e\u0927\u094d\u092f\u0947 \u092e\u093e\u092f\u0915\u094d\u0930\u094b\u092b\u094b\u0928\u091a\u0940 \u092a\u0930\u0935\u093e\u0928\u0917\u0940 \u0926\u094d\u092f\u093e \u0915\u093f\u0902\u0935\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u093e.",
      micNoSpeech:
        "\u092e\u0932\u093e \u0915\u093e\u0939\u0940 \u0910\u0915\u0942 \u0906\u0932\u0947 \u0928\u093e\u0939\u0940, \u092e\u094d\u0939\u0923\u0942\u0928 \u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0925\u093e\u0902\u092c\u0932\u0947 \u0906\u0939\u0947. \u0915\u0943\u092a\u092f\u093e \u092a\u0941\u0928\u094d\u0939\u093e \u092a\u094d\u0930\u092f\u0924\u094d\u0928 \u0915\u0930\u093e \u0915\u093f\u0902\u0935\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u093e.",
      micError:
        "\u0935\u094d\u0939\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0905\u091a\u093e\u0928\u0915 \u0925\u093e\u0902\u092c\u0932\u0947. \u0915\u0943\u092a\u092f\u093e \u092a\u0941\u0928\u094d\u0939\u093e \u092a\u094d\u0930\u092f\u0924\u094d\u0928 \u0915\u0930\u093e \u0915\u093f\u0902\u0935\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u093e.",
      langChanged:
        "\u092d\u093e\u0937\u093e \u092e\u0930\u093e\u0920\u0940\u092e\u0927\u094d\u092f\u0947 \u092c\u0926\u0932\u0932\u0940 \u0906\u0939\u0947. {company} \u092c\u0926\u094d\u0926\u0932 \u0906\u092a\u0932\u094d\u092f\u093e\u0932\u093e \u0915\u093e\u092f \u091c\u093e\u0923\u0942\u0928 \u0918\u094d\u092f\u093e\u092f\u091a\u0947 \u0906\u0939\u0947?",
      error:
        "\u0915\u094d\u0937\u092e\u0938\u094d\u0935, \u0939\u0940 \u092e\u093e\u0939\u093f\u0924\u0940 \u092e\u093e\u091d\u094d\u092f\u093e\u0915\u0921\u0947 \u0928\u093e\u0939\u0940. \u0915\u0943\u092a\u092f\u093e \u0906\u092e\u091a\u094d\u092f\u093e\u0936\u0940 {phone} \u0935\u0930 \u0915\u0949\u0932 \u0915\u0930\u093e \u0915\u093f\u0902\u0935\u093e {email} \u0935\u0930 \u0908\u092e\u0947\u0932 \u0915\u0930\u093e \u0906\u0923\u093f \u0906\u092e\u091a\u0940 \u091f\u0940\u092e \u0924\u0941\u092e\u094d\u0939\u093e\u0932\u093e \u092e\u0926\u0924 \u0915\u0930\u0947\u0932.",
      typing:
        "\u0938\u0939\u093e\u092f\u094d\u092f\u0915 \u091f\u093e\u0907\u092a \u0915\u0930\u0924 \u0906\u0939\u0947",
      noticeLabel: "\u0938\u0942\u091a\u0928\u093e",
      onlineStatus: "\u0911\u0928\u0932\u093e\u0907\u0928",
      speaking: "\u092c\u094b\u0932\u0924 \u0906\u0939\u0947",
      askName:
        "\u0938\u0941\u0930\u0941\u0935\u093e\u0924 \u0915\u0930\u0923\u094d\u092f\u093e\u092a\u0942\u0930\u094d\u0935\u0940, \u092e\u0932\u093e \u0906\u092a\u0932\u0947 \u0928\u093e\u0935 \u0938\u093e\u0902\u0917\u093e\u0932 \u0915\u093e?",
      nameAck:
        "\u0906\u092a\u0932\u094d\u092f\u093e\u0932\u093e \u092d\u0947\u091f\u0942\u0928 \u0906\u0928\u0902\u0926 \u091d\u093e\u0932\u093e, {name}! \u092e\u0940 \u0906\u091c \u0906\u092a\u0932\u0940 \u0915\u0936\u0940 \u092e\u0926\u0924 \u0915\u0930\u0942 \u0936\u0915\u0924\u094b?",
    },
    hi: {
      langQuestion:
        "\u0928\u092e\u0938\u094d\u0924\u0947! \u0906\u092a \u0915\u093f\u0938 \u092d\u093e\u0937\u093e \u092e\u0947\u0902 \u092c\u093e\u0924 \u0915\u0930\u0928\u093e \u091a\u093e\u0939\u0947\u0902\u0917\u0947?",
      langSub:
        "\u0936\u0941\u0930\u0942 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092d\u093e\u0937\u093e \u091a\u0941\u0928\u0947\u0902\u0964 \u0906\u092a \u0907\u0938\u0947 \u092c\u093e\u0926 \u092e\u0947\u0902 \u0915\u092d\u0940 \u092d\u0940 \u092c\u0926\u0932 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964",
      langFoot:
        "\u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0914\u0930 \u092a\u0922\u093c\u0915\u0930 \u0938\u0941\u0928\u093e\u0928\u093e \u0906\u092a\u0915\u0947 \u0921\u093f\u0935\u093e\u0907\u0938 \u0915\u0940 \u0938\u094d\u092a\u0940\u091a \u0938\u0941\u0935\u093f\u0927\u093e\u0913\u0902 \u0915\u093e \u0909\u092a\u092f\u094b\u0917 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u092a\u0922\u093c\u0915\u0930 \u0938\u0941\u0928\u093e\u0928\u093e \u0936\u0941\u0930\u0942 \u092e\u0947\u0902 \u091a\u093e\u0932\u0942 \u0930\u0939\u0924\u093e \u0939\u0948\u0964",
      englishLabel: "\u0905\u0902\u0917\u094d\u0930\u0947\u091c\u093c\u0940",
      marathiNative: "\u092e\u0930\u093e\u0920\u0940",
      marathiLabel: "\u092e\u0930\u093e\u0920\u0940",
      hindiNative: "\u0939\u093f\u0902\u0926\u0940",
      hindiLabel: "\u0939\u093f\u0902\u0926\u0940",
      welcome:
        "{company} \u092e\u0947\u0902 \u0906\u092a\u0915\u093e \u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948! \u092e\u0948\u0902 \u0906\u092a\u0915\u093e \u0935\u0930\u094d\u091a\u0941\u0905\u0932 \u0938\u0939\u093e\u092f\u0915 \u0939\u0942\u0901\u0964 \u0906\u091c \u092e\u0948\u0902 \u0906\u092a\u0915\u0940 \u0915\u0948\u0938\u0947 \u092e\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0942\u0901?",
      chips: [
        "\u0939\u092e\u093e\u0930\u0940 \u0938\u0947\u0935\u093e\u090f\u0901",
        "\u092e\u0941\u092b\u093c\u094d\u0924 \u0915\u094b\u091f\u0947\u0936\u0928 \u092a\u093e\u090f\u0902",
        "\u0938\u0902\u092a\u0930\u094d\u0915 \u0935\u093f\u0935\u0930\u0923",
        "\u0938\u093e\u0907\u092c\u0930 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0938\u0939\u093e\u092f\u0924\u093e",
      ],
      placeholder:
        "\u0905\u092a\u0928\u093e \u0938\u0902\u0926\u0947\u0936 \u0932\u093f\u0916\u0947\u0902...",
      send: "\u0938\u0902\u0926\u0947\u0936 \u092d\u0947\u091c\u0947\u0902",
      micStart:
        "\u0939\u0948\u0902\u0921\u094d\u0938-\u092b\u093c\u094d\u0930\u0940 \u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902",
      micStop:
        "\u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u092c\u0902\u0926 \u0915\u0930\u0947\u0902",
      speakerOn:
        "\u092a\u0922\u093c\u0915\u0930 \u0938\u0941\u0928\u093e\u0928\u093e \u092c\u0902\u0926 \u0915\u0930\u0947\u0902",
      speakerOff:
        "\u092a\u0922\u093c\u0915\u0930 \u0938\u0941\u0928\u093e\u0928\u093e \u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902",
      changeLang: "\u092d\u093e\u0937\u093e \u092c\u0926\u0932\u0947\u0902",
      close: "\u091a\u0948\u091f \u092c\u0902\u0926 \u0915\u0930\u0947\u0902",
      listen: "\u0938\u0941\u0928\u0947\u0902",
      listening: "\u0938\u0941\u0928 \u0930\u0939\u093e \u0939\u0948...",
      micUnsupported:
        "\u0907\u0938 \u092c\u094d\u0930\u093e\u0909\u091c\u093c\u0930 \u092e\u0947\u0902 \u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0938\u092e\u0930\u094d\u0925\u093f\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0915\u0943\u092a\u092f\u093e \u0905\u092a\u0928\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u0947\u0902\u0964",
      micDenied:
        "\u092e\u093e\u0907\u0915\u094d\u0930\u094b\u092b\u093c\u094b\u0928 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0905\u0938\u094d\u0935\u0940\u0915\u093e\u0930 \u0915\u0930 \u0926\u0940 \u0917\u0908\u0964 \u0915\u0943\u092a\u092f\u093e \u092c\u094d\u0930\u093e\u0909\u091c\u093c\u0930 \u0938\u0947\u091f\u093f\u0902\u0917\u094d\u0938 \u092e\u0947\u0902 \u092e\u093e\u0907\u0915\u094d\u0930\u094b\u092b\u093c\u094b\u0928 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0926\u0947\u0902, \u092f\u093e \u0905\u092a\u0928\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u0947\u0902\u0964",
      micNoSpeech:
        "\u092e\u0941\u091d\u0947 \u0915\u0941\u091b \u0938\u0941\u0928\u093e\u0908 \u0928\u0939\u0940\u0902 \u0926\u093f\u092f\u093e, \u0907\u0938\u0932\u093f\u090f \u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u092c\u0902\u0926 \u0939\u094b \u0917\u092f\u093e \u0939\u0948\u0964 \u0915\u0943\u092a\u092f\u093e \u092b\u093f\u0930 \u0938\u0947 \u092a\u094d\u0930\u092f\u093e\u0938 \u0915\u0930\u0947\u0902 \u092f\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u0947\u0902\u0964",
      micError:
        "\u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0905\u091a\u093e\u0928\u0915 \u092c\u0902\u0926 \u0939\u094b \u0917\u092f\u093e\u0964 \u0915\u0943\u092a\u092f\u093e \u092b\u093f\u0930 \u0938\u0947 \u092a\u094d\u0930\u092f\u093e\u0938 \u0915\u0930\u0947\u0902 \u092f\u093e \u0938\u0902\u0926\u0947\u0936 \u091f\u093e\u0907\u092a \u0915\u0930\u0947\u0902\u0964",
      langChanged:
        "\u092d\u093e\u0937\u093e \u0939\u093f\u0902\u0926\u0940 \u092e\u0947\u0902 \u092c\u0926\u0932 \u0917\u0908 \u0939\u0948\u0964 {company} \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902 \u0906\u092a \u0915\u094d\u092f\u093e \u091c\u093e\u0928\u0928\u093e \u091a\u093e\u0939\u0947\u0902\u0917\u0947?",
      error:
        "\u0915\u094d\u0937\u092e\u093e \u0915\u0930\u0947\u0902, \u092f\u0939 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u092e\u0947\u0930\u0947 \u092a\u093e\u0938 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0915\u0943\u092a\u092f\u093e \u0939\u092e\u0938\u0947 {phone} \u092a\u0930 \u0915\u0949\u0932 \u0915\u0930\u0947\u0902 \u092f\u093e {email} \u092a\u0930 \u0908\u092e\u0947\u0932 \u0915\u0930\u0947\u0902, \u0939\u092e\u093e\u0930\u0940 \u091f\u0940\u092e \u0906\u092a\u0915\u0940 \u092e\u0926\u0926 \u0915\u0930\u0947\u0917\u0940\u0964",
      typing:
        "\u0938\u0939\u093e\u092f\u0915 \u091f\u093e\u0907\u092a \u0915\u0930 \u0930\u0939\u093e \u0939\u0948",
      noticeLabel: "\u0938\u0942\u091a\u0928\u093e",
      onlineStatus: "\u0911\u0928\u0932\u093e\u0907\u0928",
      speaking: "\u092c\u094b\u0932 \u0930\u0939\u093e \u0939\u0948",
      askName:
        "\u0936\u0941\u0930\u0942 \u0915\u0930\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947, \u0915\u094d\u092f\u093e \u092e\u0948\u0902 \u0906\u092a\u0915\u093e \u0928\u093e\u092e \u091c\u093e\u0928 \u0938\u0915\u0924\u093e \u0939\u0942\u0901?",
      nameAck:
        "\u0906\u092a\u0938\u0947 \u092e\u093f\u0932\u0915\u0930 \u0905\u091a\u094d\u091b\u093e \u0932\u0917\u093e, {name}! \u0906\u091c \u092e\u0948\u0902 \u0906\u092a\u0915\u0940 \u0915\u0948\u0938\u0947 \u092e\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0942\u0901?",
    },
  };

  Object.keys(I18N_FIX).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(I18N_FIX[code]).forEach(function (key) {
      I18N[code][key] = I18N_FIX[code][key];
    });
  });

  function t(key) {
    var table = I18N[lang] || I18N.en;
    var value = table[key];
    if (typeof value === "string") {
      return value
        .replace(/\{company\}/g, companyName)
        .replace(/\{phone\}/g, companyPhone)
        .replace(/\{email\}/g, companyEmail)
        .replace(/\{name\}/g, clientName || "");
    }
    return value;
  }

  var storedLang = readSession(STORE.lang);
  var lang = I18N[storedLang] ? storedLang : null;
  var storedName = readSession(STORE.name) || "";
  var clientName = storedName ? cleanName(storedName) : "";
  var messages = restoreMessages();
  var chipsHidden = readSession(STORE.chips) === "1";
  var awaitingName = !clientName && readSession(STORE.awaitName) === "1";
  var speakerOn = readSession(STORE.speaker) !== "0";
  var sending = false;
  var isOpen = false;
  var voiceMode = false;
  var voiceBlocked = false;
  var botSpeaking = false;
  var activeUtterance = null;

  var SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var synth = window.speechSynthesis || null;

  function restoreMessages() {
    try {
      var raw = JSON.parse(readSession(STORE.messages) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw
        .filter(function (item) {
          return (
            item &&
            (item.role === "user" || item.role === "model") &&
            typeof item.text === "string" &&
            item.text.trim()
          );
        })
        .slice(-40)
        .map(function (item) {
          return { role: item.role, text: item.text };
        });
    } catch (error) {
      return [];
    }
  }

  function saveMessages() {
    writeSession(STORE.messages, JSON.stringify(messages.slice(-40)));
  }

  if (messages.some(function (m) { return m.role === "user"; })) {
    chipsHidden = true;
  }

  /* ---------------- Icons ---------------- */
  var ICONS = {
    chat:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    bot:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>',
    speaker:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    speakerOff:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    listen:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
  };

  /* ---------------- DOM ---------------- */
  var root = document.createElement("div");
  root.id = "cb-widget";
  root.className = "cb-root";
  root.innerHTML =
    '<button type="button" class="cb-launcher" id="cb-launcher" aria-expanded="false" aria-controls="cb-panel" aria-label="' +
    escapeAttr(config.botName) +
    ' - open chat">' +
    ICONS.chat +
    '<span class="cb-launcher-dot" aria-hidden="true"></span>' +
    "</button>" +
    '<section class="cb-panel" id="cb-panel" role="dialog" aria-modal="false" aria-label="' +
    escapeAttr(config.botName) +
    '" tabindex="-1">' +
    '<header class="cb-header">' +
    '<div class="cb-avatar" aria-hidden="true">' +
    '<span class="cb-logo-text">e2e</span>' +
    '<span class="cb-logo-dot" aria-hidden="true"></span>' +
    "</div>" +
    '<span class="cb-speaking" id="cb-speaking" aria-live="polite"></span>' +
    '<div class="cb-header-actions">' +
    '<button type="button" class="cb-icon-btn" id="cb-lang-btn" aria-label="Change language">' +
    ICONS.globe +
    "</button>" +
    '<button type="button" class="cb-icon-btn" id="cb-speaker-btn" aria-pressed="true" aria-label="Turn off read-aloud">' +
    ICONS.speaker +
    "</button>" +
    '<button type="button" class="cb-icon-btn" id="cb-close-btn" aria-label="Close chat">' +
    ICONS.close +
    "</button>" +
    "</div>" +
    "</header>" +
    '<div class="cb-body">' +
    '<div class="cb-screen cb-lang cb-active" id="cb-lang-screen">' +
    '<div class="cb-lang">' +
    '<h2 class="cb-lang-title" id="cb-lang-title"></h2>' +
    '<p class="cb-lang-sub" id="cb-lang-sub"></p>' +
    '<div class="cb-lang-list" role="group" aria-labelledby="cb-lang-title">' +
    '<button type="button" class="cb-lang-btn" data-lang="en"><span><span class="cb-lang-native"></span><br><span class="cb-lang-label"></span></span>' +
    ICONS.globe.replace("<svg ", '<svg class="cb-lang-globe" ') +
    "</button>" +
    '<button type="button" class="cb-lang-btn" data-lang="mr"><span><span class="cb-lang-native"></span><br><span class="cb-lang-label"></span></span>' +
    ICONS.globe.replace("<svg ", '<svg class="cb-lang-globe" ') +
    "</button>" +
    '<button type="button" class="cb-lang-btn" data-lang="hi"><span><span class="cb-lang-native"></span><br><span class="cb-lang-label"></span></span>' +
    ICONS.globe.replace("<svg ", '<svg class="cb-lang-globe" ') +
    "</button>" +
    "</div>" +
    '<p class="cb-lang-foot" id="cb-lang-foot"></p>' +
    "</div>" +
    "</div>" +
    '<div class="cb-screen cb-chat" id="cb-chat-screen">' +
    '<div class="cb-log" id="cb-log" role="log" aria-live="polite" aria-relevant="additions text"></div>' +
    '<div class="cb-chips" id="cb-chips"></div>' +
    '<div class="cb-listening" id="cb-listening" role="status" aria-live="polite">' +
    '<span class="cb-listening-dot" aria-hidden="true"></span>' +
    '<span class="cb-interim" id="cb-interim"></span>' +
    "</div>" +
    "</div>" +
    "</div>" +
    '<form class="cb-composer" id="cb-composer" autocomplete="off">' +
    '<input class="cb-input" id="cb-input" type="text" maxlength="1500" enterkeyhint="send" />' +
    '<button type="submit" class="cb-send" id="cb-send" aria-label="Send message">' +
    ICONS.send +
    "</button>" +
    "</form>" +
    "</section>";

  var launcher = root.querySelector("#cb-launcher");
  var panel = root.querySelector("#cb-panel");
  var langScreen = root.querySelector("#cb-lang-screen");
  var chatScreen = root.querySelector("#cb-chat-screen");
  var langTitle = root.querySelector("#cb-lang-title");
  var langSub = root.querySelector("#cb-lang-sub");
  var langFoot = root.querySelector("#cb-lang-foot");
  var langButtons = root.querySelectorAll(".cb-lang-btn");
  var log = root.querySelector("#cb-log");
  var chips = root.querySelector("#cb-chips");
  var listeningBar = root.querySelector("#cb-listening");
  var speakingLabel = root.querySelector("#cb-speaking");
  var interimText = root.querySelector("#cb-interim");
  var composer = root.querySelector("#cb-composer");
  var input = root.querySelector("#cb-input");
  var sendBtn = root.querySelector("#cb-send");
  var speakerBtn = root.querySelector("#cb-speaker-btn");
  var langBtn = root.querySelector("#cb-lang-btn");
  var closeBtn = root.querySelector("#cb-close-btn");

  /* ---------------- Helpers ---------------- */
  function cleanName(value) {
    return String(value || "")
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 40);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[char];
    });
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }

  function boldify(value) {
    return value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function formatMessage(text) {
    var lines = escapeHtml(text).split(/\r?\n/);
    var html = "";
    var list = [];

    function flushList() {
      if (!list.length) return;
      html +=
        "<ul>" +
        list
          .map(function (item) {
            return "<li>" + boldify(item) + "</li>";
          })
          .join("") +
        "</ul>";
      list = [];
    }

    lines.forEach(function (raw) {
      var line = raw.trim();
      var bullet = line.match(/^[-*]\s+(.*)$/);
      if (bullet) {
        list.push(bullet[1]);
        return;
      }
      flushList();
      if (line) html += "<p>" + boldify(line) + "</p>";
    });
    flushList();
    return html || "<p></p>";
  }

  function stripMarkdown(text) {
    return String(text)
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`#>]+/g, "")
      .replace(/^\s*[-*]\s*/gm, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function scrollToBottom() {
    log.scrollTop = log.scrollHeight;
  }

  function setText(el, value) {
    if (el) el.textContent = value;
  }

  /* ---------------- Static labels ---------------- */
  function applyStaticStrings() {
    setText(langTitle, t("langQuestion"));
    setText(langSub, t("langSub"));
    setText(
      langFoot,
      SpeechRecognition
        ? t("langFoot") + " " + t("voiceAutoNote")
        : t("langFoot")
    );

    var labelKeys = {
      en: { native: "englishNative", label: "englishLabel" },
      mr: { native: "marathiNative", label: "marathiLabel" },
      hi: { native: "hindiNative", label: "hindiLabel" },
    };
    langButtons.forEach(function (button) {
      var code = button.getAttribute("data-lang");
      var table = I18N[code];
      var keys = labelKeys[code] || labelKeys.en;
      var nativeLabel = table[keys.native];
      var shortLabel = table[keys.label];
      button.querySelector(".cb-lang-native").textContent = nativeLabel;
      button.querySelector(".cb-lang-label").textContent = shortLabel;
      button.setAttribute(
        "aria-label",
        nativeLabel + ", " + shortLabel
      );
    });

    input.placeholder = t("placeholder");
    sendBtn.setAttribute("aria-label", t("send"));
    langBtn.setAttribute("aria-label", t("changeLang"));
    closeBtn.setAttribute("aria-label", t("close"));
    if (speakingLabel && speakingLabel.classList.contains("cb-show")) {
      setText(speakingLabel, t("speaking"));
    }

    speakerBtn.setAttribute(
      "aria-label",
      speakerOn ? t("speakerOn") : t("speakerOff")
    );
    speakerBtn.setAttribute("aria-pressed", speakerOn ? "true" : "false");
    speakerBtn.innerHTML = speakerOn ? ICONS.speaker : ICONS.speakerOff;

    launcher.setAttribute(
      "aria-label",
      config.botName + " - " + (isOpen ? t("close") : "open chat")
    );
  }

  /* ---------------- Screens ---------------- */
  function setScreen(screen) {
    var showChat = screen === "chat" && !!lang;
    langScreen.classList.toggle("cb-active", !showChat);
    chatScreen.classList.toggle("cb-active", showChat);
    panel.classList.toggle("cb-has-lang", showChat);

    if (showChat) {
      renderMessages();
      renderChips();
      window.setTimeout(scrollToBottom, 40);
    }
  }

  function renderMessages() {
    log.innerHTML = "";
    messages.forEach(function (message) {
      log.appendChild(buildMessage(message.role, message.text, false));
    });
    scrollToBottom();
  }

  function buildMessage(role, text, animate) {
    var wrap = document.createElement("div");
    wrap.className =
      "cb-msg " + (role === "user" ? "cb-user" : "cb-bot");
    if (!animate) wrap.style.animation = "none";

    var bubble = document.createElement("div");
    bubble.className = "cb-bubble";
    bubble.innerHTML = formatMessage(text);
    wrap.appendChild(bubble);

    if (role === "model") {
      var meta = document.createElement("div");
      meta.className = "cb-meta";
      var listen = document.createElement("button");
      listen.type = "button";
      listen.className = "cb-listen";
      listen.innerHTML = ICONS.listen + "<span>" + escapeHtml(t("listen")) + "</span>";
      listen.setAttribute("aria-label", t("listen") + ": " + stripMarkdown(text));
      listen.addEventListener("click", function () {
        speak(text, function () {
          if (voiceMode) startListening();
        });
      });
      meta.appendChild(listen);
      wrap.appendChild(meta);
    }

    return wrap;
  }

  function addMessage(role, text, options) {
    options = options || {};
    messages.push({ role: role, text: text });
    saveMessages();

    var node = buildMessage(role, text, true);
    log.appendChild(node);
    scrollToBottom();

    if (role === "model" && speakerOn && synth) {
      speak(text, function () {
        if (voiceMode) startListening();
      });
    }

    return node;
  }

  function addNotice(text) {
    var node = document.createElement("div");
    node.className = "cb-notice";
    node.setAttribute("role", "alert");
    node.textContent = text;
    log.appendChild(node);
    scrollToBottom();
  }

  /* ---------------- Chips ---------------- */
  function renderChips() {
    chips.innerHTML = "";
    var show = !!lang && !chipsHidden && !awaitingName && messages.length > 0;
    chips.hidden = !show;
    if (!show) return;

    (t("chips") || []).forEach(function (label) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "cb-chip";
      button.textContent = label;
      button.addEventListener("click", function () {
        sendMessage(label);
      });
      chips.appendChild(button);
    });
  }

  function hideChips() {
    chipsHidden = true;
    writeSession(STORE.chips, "1");
    chips.hidden = true;
    chips.innerHTML = "";
  }

  /* ---------------- Language / name ---------------- */
  function beginChat(options) {
    options = options || {};
    if (messages.length === 0) {
      if (clientName) {
        addMessage("model", t("welcomeNamed"));
        awaitingName = false;
        removeSession(STORE.awaitName);
      } else {
        addMessage("model", t("welcome") + "\n\n" + t("askName"));
        awaitingName = true;
        writeSession(STORE.awaitName, "1");
      }
      chipsHidden = false;
      removeSession(STORE.chips);
    } else if (options.announce === true) {
      addMessage("model", t("langChanged"));
    }

    setScreen("chat");
    window.setTimeout(function () {
      if (isOpen) input.focus({ preventScroll: true });
    }, 60);
    maybeStartVoice();
  }

  function chooseLanguage(nextLang, options) {
    options = options || {};
    var changed = lang !== null && lang !== nextLang;
    lang = nextLang;
    writeSession(STORE.lang, lang);

    applyStaticStrings();
    stopVoiceMode();

    beginChat({ announce: changed || options.announce === true });
  }

  function nameFromText(rawText) {
    var value = cleanName(rawText);
    if (!value) return "";
    var prefix = new RegExp(
      "^(my name is|i am|i'm|this is|\\u092e\\u093e\\u091d\\u0947 \\u0928\\u093e\\u0935|\\u092e\\u093e\\u091d\\u0902 \\u0928\\u093e\\u0935|\\u092e\\u0947\\u0930\\u093e \\u0928\\u093e\\u092e|\\u092e\\u0948\\u0902|\\u092e\\u0940)\\s+",
      "i"
    );
    value = value.replace(prefix, "").trim();
    return value
      .replace(
        /\s+(\u0939\u0942\u0901|\u0939\u0942\u0902|\u0939\u0948\u0902|\u0939\u0948|\u0906\u0939\u0947\u0924|\u0906\u0939\u0947\u0902|\u0906\u0939\u0947)\.?$/i,
        ""
      )
      .trim();
  }

  function looksLikeName(text) {
    var value = cleanName(text);
    if (!value) return false;
    var words = value.split(" ").filter(Boolean);
    return (
      words.length <= 4 &&
      value.length <= 40 &&
      !/[?\uFF1F!]/.test(value) &&
      !/[0-9]/.test(value)
    );
  }

  function handleNameReply(rawText) {
    var name = nameFromText(rawText);
    var isName = looksLikeName(name);
    awaitingName = false;
    removeSession(STORE.awaitName);
    addMessage("user", rawText);
    input.value = "";

    if (isName) {
      clientName = name;
      writeSession(STORE.name, clientName);
      var ack = t("nameAck");
      addMessage("model", ack);
      chipsHidden = false;
      removeSession(STORE.chips);
      renderChips();
    } else {
      hideChips();
      requestReply();
    }
  }

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      chooseLanguage(button.getAttribute("data-lang"));
    });
  });

  langBtn.addEventListener("click", function () {
    applyStaticStrings();
    setScreen("lang");
    window.setTimeout(function () {
      var first = langButtons[0];
      if (first) first.focus({ preventScroll: true });
    }, 30);
  });

  /* ---------------- Panel ---------------- */
  function openPanel(options) {
    options = options || {};
    isOpen = true;
    root.classList.add("cb-is-open");
    panel.classList.add("cb-open");
    launcher.setAttribute("aria-expanded", "true");
    applyStaticStrings();

    if (lang) setScreen("chat");
    else setScreen("lang");

    if (options.focus) {
      window.setTimeout(function () {
        if (lang) {
          input.focus({ preventScroll: true });
        } else {
          var first = langButtons[0];
          if (first) first.focus({ preventScroll: true });
        }
      }, 80);
    }

    maybeStartVoice();
  }

  function closePanel(options) {
    options = options || {};
    isOpen = false;
    root.classList.remove("cb-is-open");
    panel.classList.remove("cb-open");
    launcher.setAttribute("aria-expanded", "false");
    stopVoiceMode();
    stopSpeaking();
    applyStaticStrings();
    if (options.focus) {
      window.setTimeout(function () {
        launcher.focus({ preventScroll: true });
      }, 40);
    }
  }

  launcher.addEventListener("click", function () {
    if (isOpen) closePanel({ focus: true });
    else {
      openPanel({ focus: true });
      maybeStartVoice();
    }
  });

  closeBtn.addEventListener("click", function () {
    closePanel({ focus: true });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen) {
      closePanel({ focus: true });
    }
  });

  /* Public API so the site's own button (e.g. "Let's talk") can control
     the widget now that the built-in launcher is hidden. */
  window.E2EChatbot = {
    open: function () {
      openPanel({ focus: true });
    },
    close: function () {
      closePanel({ focus: true });
    },
    toggle: function () {
      if (isOpen) closePanel({ focus: true });
      else openPanel({ focus: true });
    },
    isOpen: function () {
      return isOpen;
    },
  };

  /* ---------------- Sending ---------------- */
  function setBusy(busy) {
    sendBtn.disabled = busy;
    panel.setAttribute("aria-busy", busy ? "true" : "false");
  }

  function showTyping() {
    var wrap = document.createElement("div");
    wrap.className = "cb-msg cb-bot";
    wrap.id = "cb-typing-row";
    wrap.style.animation = "none";
    var bubble = document.createElement("div");
    bubble.className = "cb-typing";
    bubble.setAttribute("role", "status");
    bubble.setAttribute("aria-label", t("typing"));
    bubble.innerHTML = "<span></span><span></span><span></span>";
    wrap.appendChild(bubble);
    log.appendChild(wrap);
    scrollToBottom();
  }

  function removeTyping() {
    var node = root.querySelector("#cb-typing-row");
    if (node) node.remove();
  }

  function conversationForApi() {
    var start = 0;
    for (var i = 0; i < messages.length; i += 1) {
      if (messages[i].role === "user") {
        start = i;
        break;
      }
    }
    return messages.slice(start).slice(-12);
  }

  function fetchReply(payload) {
    var controller =
      typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, 12000)
      : null;

    return fetch(config.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined,
    })
      .then(function (response) {
        return response
          .json()
          .catch(function () {
            return null;
          })
          .then(function (data) {
            if (timer) window.clearTimeout(timer);
            if (!response.ok || !data || !data.reply) {
              throw new Error("bad_response");
            }
            return String(data.reply).trim().slice(0, 4000);
          });
      })
      .catch(function (error) {
        if (timer) window.clearTimeout(timer);
        throw error;
      });
  }

  async function requestReply() {
    if (sending) return;
    sending = true;
    setBusy(true);
    showTyping();

    var payload = {
      messages: conversationForApi(),
      lang: lang || "en",
      name: clientName || "",
    };

    var reply = null;
    try {
      reply = await fetchReply(payload);
    } catch (error) {
      reply = null;
    }

    if (!reply) {
      try {
        await new Promise(function (resolve) {
          window.setTimeout(resolve, 700);
        });
        reply = await fetchReply(payload);
      } catch (error) {
        reply = null;
      }
    }

    removeTyping();

    if (reply) {
      addMessage("model", reply);
    } else {
      addNotice(t("error"));
      if (voiceMode) {
        window.setTimeout(function () {
          if (voiceMode && !listening && !botSpeaking && !sending) startListening();
        }, 400);
      }
    }

    sending = false;
    setBusy(false);
  }

  function sendMessage(rawText) {
    if (sending) return;
    var text = String(rawText || "").trim().slice(0, 1500);
    if (!text || !lang) return;

    if (voiceMode && listening) {
      pendingSend = false;
      abortRecognition();
    }

    if (botSpeaking) stopSpeaking();

    if (awaitingName) {
      handleNameReply(text);
      return;
    }

    hideChips();
    addMessage("user", text);
    input.value = "";
    setScreen("chat");
    requestReply();
  }

  composer.addEventListener("submit", function (event) {
    event.preventDefault();
    sendMessage(input.value);
  });

  input.addEventListener("keydown", function (event) {
    stopListeningForTyping();
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input.value);
    }
  });

  function stopListeningForTyping() {
    if (voiceMode) abortRecognition();
  }

  input.addEventListener("pointerdown", stopListeningForTyping);

  /* ---------------- Speech output ---------------- */
  var MR_SPEECH_SET = new Set(
    "आहे आहेत आहोत आणि तुम्ही तुम्हाला तुमचा तुमची आम्ही आमच्या आमचे मी मला काय कसे कशी कसा नाही होते होता करतो करते देतो देतात आपण येथे मध्ये साठी पण खूप जास्त कमी बद्दल कोणत्या कोणते किती मिळवा मिळवायचे करू शकता शकतो झाले सांगा हवे हवी हवा ची चा चे कृपया किंवा नंतर आता आज".split(
      /\s+/
    )
  );
  var HI_SPEECH_SET = new Set(
    "है हैं हूँ हूं और आप आपकी आपका आपको हम हमारी हमारा हमें मैं मुझे क्या कैसे कैसी कैसा नहीं में के की का को से यह ये वह वो करते करता करती देते देता देती बहुत अधिक बारे कौन कितना कितनी चाहिए सकते सकता सकती करें दें बताओ बताइए कृपया".split(
      /\s+/
    )
  );

  function detectDevanagariLang(text) {
    var value = String(text || "");
    if (!/[\u0900-\u097F]/.test(value)) return null;
    var tokens = value.split(/[^\u0900-\u097F]+/);
    var mr = 0;
    var hi = 0;
    for (var i = 0; i < tokens.length; i += 1) {
      var word = tokens[i];
      if (!word) continue;
      if (MR_SPEECH_SET.has(word)) mr += 1;
      if (HI_SPEECH_SET.has(word)) hi += 1;
    }
    mr += (value.match(/[ळऱ]/g) || []).length * 4;
    if (mr > hi) return "mr";
    if (hi > mr) return "hi";
    return null;
  }

  function detectSpeechLang(text, selectedLang) {
    var value = String(text || "");
    if (/[\u0900-\u097F]/.test(value)) {
      var detected = detectDevanagariLang(value);
      if (detected === "mr") return "mr-IN";
      if (detected === "hi") return "hi-IN";
      return selectedLang === "mr" ? "mr-IN" : "hi-IN";
    }
    if (/[A-Za-z]/.test(value)) return "en-GB";
    return SPEECH_LANG[selectedLang] || "en-IN";
  }

  function normalizeSpeechText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9\u0900-\u097F\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isLikelyEcho(heard, spoken) {
    var h = normalizeSpeechText(heard);
    if (!h) return false;
    if (spoken.indexOf(h) >= 0) return true;

    var words = h.split(" ").filter(function (word) {
      return word.length > 1;
    });
    if (!words.length) return true;

    var hits = 0;
    words.forEach(function (word) {
      if (spoken.indexOf(word) >= 0) hits += 1;
    });
    return hits / words.length >= 0.6;
  }

  var speechToken = 0;
  var speakListenTimer = null;
  var currentSpeechText = "";
  var monitorStream = null;
  var monitorCtx = null;
  var monitorAnalyser = null;
  var monitorRaf = null;
  var echoUnavailable = false;

  function normVoiceLang(voice) {
    return String(voice.lang || "").replace("_", "-").toLowerCase();
  }

  function scoreVoice(voice, base, target) {
    var value = normVoiceLang(voice);
    var name = String(voice.name || "").toLowerCase();
    var score = 0;

    if (value === target) score += 100;
    else if (value === base + "-in") score += 70;
    else if (value.indexOf(base + "-") === 0) score += 60;

    if (name.indexOf("google") >= 0) score += 25;
    if (/natural|neural|premium|enhanced/.test(name)) score += 20;
    if (voice.localService === false) score += 6;
    if (name.indexOf("female") >= 0) score += 2;

    return score;
  }

  function pickVoice(targetLang) {
    if (!synth) return null;
    var voices = synth.getVoices() || [];
    if (!voices.length) return null;

    var target = String(targetLang || SPEECH_LANG[lang] || "en-IN").toLowerCase();
    var base = target.split("-")[0];

    var candidates = voices.filter(function (voice) {
      var value = normVoiceLang(voice);
      if (base === "hi" || base === "mr") {
        return value.indexOf("hi") === 0 || value.indexOf("mr") === 0;
      }
      return value.indexOf(base) === 0;
    });

    if (!candidates.length) return null;

    var best = null;
    var bestScore = -1;
    candidates.forEach(function (voice) {
      var score = scoreVoice(voice, base, target);
      if (score > bestScore) {
        bestScore = score;
        best = voice;
      }
    });

    return best;
  }

  function ensureVoices(callback) {
    if (!synth) {
      callback();
      return;
    }
    if ((synth.getVoices() || []).length) {
      callback();
      return;
    }

    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      synth.onvoiceschanged = null;
      callback();
    };

    synth.onvoiceschanged = finish;
    window.setTimeout(finish, 700);
  }

  function setSpeaking(show) {
    if (!speakingLabel) return;
    speakingLabel.classList.toggle("cb-show", !!show);
    setText(speakingLabel, show ? t("speaking") : "");
  }

  function stopSpeaking() {
    speechToken += 1;
    if (speakListenTimer) {
      window.clearTimeout(speakListenTimer);
      speakListenTimer = null;
    }
    stopEchoWatch();
    if (activeUtterance) {
      activeUtterance.onend = null;
      activeUtterance.onerror = null;
      activeUtterance = null;
    }
    botSpeaking = false;
    setSpeaking(false);
    if (synth) {
      try {
        synth.cancel();
      } catch (error) {
        /* ignore */
      }
    }
  }

  function stopEchoWatch() {
    if (monitorRaf) {
      window.cancelAnimationFrame(monitorRaf);
      monitorRaf = null;
    }
    if (monitorCtx) {
      try {
        monitorCtx.close();
      } catch (error) {
        /* ignore */
      }
      monitorCtx = null;
      monitorAnalyser = null;
    }
    if (monitorStream) {
      monitorStream.getTracks().forEach(function (track) {
        track.stop();
      });
      monitorStream = null;
    }
  }

  function bargeIn() {
    if (!botSpeaking) return;
    stopSpeaking();
    if (voiceMode) {
      window.setTimeout(function () {
        if (voiceMode && !listening && !botSpeaking) startListening();
      }, 120);
    }
  }

  function startEchoWatch() {
    if (echoUnavailable || monitorStream || !voiceMode) return;
    var media = navigator.mediaDevices;
    if (!media || !media.getUserMedia) {
      echoUnavailable = true;
      return;
    }
    media
      .getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      })
      .then(function (stream) {
        if (!botSpeaking || !voiceMode) {
          stream.getTracks().forEach(function (track) {
            track.stop();
          });
          return;
        }
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) {
          stream.getTracks().forEach(function (track) {
            track.stop();
          });
          echoUnavailable = true;
          return;
        }
        monitorStream = stream;
        monitorCtx = new Ctx();
        if (monitorCtx.state === "suspended" && monitorCtx.resume) monitorCtx.resume();
        var source = monitorCtx.createMediaStreamSource(stream);
        monitorAnalyser = monitorCtx.createAnalyser();
        monitorAnalyser.fftSize = 1024;
        source.connect(monitorAnalyser);
        var data = new Uint8Array(monitorAnalyser.fftSize);
        var loudFrames = 0;
        var baseline = 0;
        var frames = 0;
        var tick = function () {
          if (!monitorAnalyser) return;
          monitorAnalyser.getByteTimeDomainData(data);
          var sum = 0;
          for (var i = 0; i < data.length; i += 1) {
            var v = (data[i] - 128) / 128;
            sum += v * v;
          }
          var rms = Math.sqrt(sum / data.length);
          frames += 1;
          if (frames <= 20) {
            if (rms > baseline) baseline = rms;
          } else {
            var gate = Math.max(0.05, baseline * 2);
            if (rms > gate) loudFrames += 1;
            else loudFrames = 0;
            if (loudFrames >= 15) {
              bargeIn();
              return;
            }
          }
          monitorRaf = window.requestAnimationFrame(tick);
        };
        monitorRaf = window.requestAnimationFrame(tick);
      })
      .catch(function () {
        echoUnavailable = true;
      });
  }

  var BRAND_PATTERN = /\b(E2E Cyber Solutions|e2e World|E2E)\b/gi;

  function buildSpeechSegments(text, targetLang) {
    var base = String(targetLang).split("-")[0];
    if (base === "en") {
      return [{ text: text, lang: targetLang, english: true }];
    }
    var pieces = [];
    var lastIndex = 0;
    var match;
    BRAND_PATTERN.lastIndex = 0;
    while ((match = BRAND_PATTERN.exec(text))) {
      if (match.index > lastIndex) {
        pieces.push({ text: text.slice(lastIndex, match.index), english: false });
      }
      pieces.push({ text: match[0], english: true });
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) {
      pieces.push({ text: text.slice(lastIndex), english: false });
    }
    var segments = [];
    for (var i = 0; i < pieces.length; i += 1) {
      var value = pieces[i].text.trim();
      if (!value) continue;
      segments.push({
        text: value,
        lang: pieces[i].english ? "en-GB" : targetLang,
        english: !!pieces[i].english,
      });
    }
    if (!segments.length) {
      segments.push({ text: text, lang: targetLang, english: false });
    }
    return segments;
  }

  function speak(text, onDone) {
    var cleaned = stripMarkdown(text);
    if (!cleaned) {
      if (onDone) onDone();
      return;
    }

    if (!synth) {
      if (onDone) onDone();
      return;
    }

    stopSpeaking();
    currentSpeechText = normalizeSpeechText(cleaned);

    if (voiceMode) {
      abortRecognition();
    }

    var token = speechToken;
    botSpeaking = true;

    ensureVoices(function () {
      if (token !== speechToken) return;

      var targetLang = detectSpeechLang(cleaned, lang);
      var segments = buildSpeechSegments(cleaned, targetLang);
      var index = 0;
      var finished = false;

      var finish = function () {
        if (finished) return;
        finished = true;
        if (speakListenTimer) {
          window.clearTimeout(speakListenTimer);
          speakListenTimer = null;
        }
        stopEchoWatch();
        activeUtterance = null;
        botSpeaking = false;
        setSpeaking(false);
        if (onDone) onDone();
      };

      var speakNext = function () {
        if (token !== speechToken || finished) return;
        if (index >= segments.length) {
          finish();
          return;
        }
        var segment = segments[index];
        index += 1;

        var utterance = new SpeechSynthesisUtterance(segment.text);
        var base = String(segment.lang).split("-")[0];
        var voice = pickVoice(segment.lang);
        if (voice) utterance.voice = voice;
        utterance.lang = voice && voice.lang ? voice.lang : segment.lang;
        utterance.rate = segment.english
          ? 1.7
          : base === "hi" || base === "mr"
            ? 1.1
            : 1.7;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onend = function () {
          if (token !== speechToken) return;
          speakNext();
        };
        utterance.onerror = function () {
          if (token !== speechToken) return;
          speakNext();
        };

        activeUtterance = utterance;
        try {
          synth.speak(utterance);
        } catch (error) {
          speakNext();
        }
      };

      setSpeaking(true);
      if (voiceMode) startEchoWatch();
      speakNext();
    });
  }

  speakerBtn.addEventListener("click", function () {
    speakerOn = !speakerOn;
    writeSession(STORE.speaker, speakerOn ? "1" : "0");
    if (!speakerOn) stopSpeaking();
    applyStaticStrings();
  });

  if (synth) {
    try {
      synth.getVoices();
      if (typeof synth.addEventListener === "function") {
        synth.addEventListener("voiceschanged", function () {
          /* voices are picked lazily at speak time */
        });
      }
    } catch (error) {
      /* ignore */
    }
  }

  /* ---------------- Speech input ---------------- */
  var recognition = null;
  var listening = false;
  var finalText = "";
  var interimValue = "";
  var pendingSend = false;
  var noSpeechCount = 0;
  var silenceTimer = null;
  var suppressRestart = false;

  function updateListeningUi(show) {
    listeningBar.classList.toggle("cb-show", !!show);
    if (!show) {
      interimText.textContent = "";
    }
  }

  function clearSilenceTimer() {
    if (silenceTimer) {
      window.clearTimeout(silenceTimer);
      silenceTimer = null;
    }
  }

  function abortRecognition() {
    suppressRestart = true;
    clearSilenceTimer();
    if (recognition) {
      try {
        recognition.abort();
      } catch (error) {
        /* ignore */
      }
      recognition = null;
    }
    listening = false;
    updateListeningUi(false);
  }

  function resetSilenceTimer() {
    clearSilenceTimer();
    silenceTimer = window.setTimeout(function () {
      if (listening && voiceMode) {
        pendingSend = true;
        try {
          recognition && recognition.stop();
        } catch (error) {
          /* ignore */
        }
      }
    }, 2500);
  }

  function updateInterim() {
    interimText.textContent = (interimValue || finalText || "").slice(0, 140);
  }

  function startListening(keepText) {
    if (!voiceMode || listening) return;

    if (!SpeechRecognition) {
      voiceBlocked = true;
      addNotice(t("micUnsupported"));
      stopVoiceMode();
      return;
    }

    if (!keepText) {
      finalText = "";
    }
    interimValue = "";
    pendingSend = false;
    suppressRestart = false;
    updateInterim();

    var instance;
    try {
      instance = new SpeechRecognition();
    } catch (error) {
      addNotice(t("micError"));
      stopVoiceMode();
      return;
    }

    recognition = instance;
    instance.lang = SPEECH_LANG[lang] || "en-IN";
    instance.continuous = true;
    instance.interimResults = true;
    instance.maxAlternatives = 1;

    instance.onstart = function () {
      if (recognition !== instance) return;
      listening = true;
      updateListeningUi(true);
      resetSilenceTimer();
    };

    instance.onresult = function (event) {
      if (recognition !== instance) return;
      noSpeechCount = 0;
      var interim = "";
      var finalChunk = "";
      for (var i = event.resultIndex; i < event.results.length; i += 1) {
        var result = event.results[i];
        var transcript = result[0] ? result[0].transcript : "";
        if (result.isFinal) {
          finalChunk += transcript + " ";
        } else {
          interim += transcript + " ";
        }
      }

      if (botSpeaking) {
        var heard = finalText + " " + finalChunk + " " + interim;
        if (isLikelyEcho(heard, currentSpeechText)) {
          resetSilenceTimer();
          return;
        }
        stopSpeaking();
      }

      finalText += finalChunk;
      interimValue = interim.trim();
      updateInterim();
      resetSilenceTimer();
    };

    instance.onerror = function (event) {
      if (recognition !== instance) return;

      if (event.error === "no-speech") {
        noSpeechCount += 1;
        if (noSpeechCount >= 3) {
          stopVoiceMode();
          addNotice(t("micNoSpeech"));
        }
        return;
      }

      if (event.error === "aborted") {
        return;
      }

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        voiceBlocked = true;
        stopVoiceMode();
        addNotice(t("micDenied"));
        return;
      }

      voiceBlocked = true;
      stopVoiceMode();
      addNotice(t("micError"));
    };

    instance.onend = function () {
      if (recognition !== instance) return;
      listening = false;
      updateListeningUi(false);

      var text = (finalText + " " + interimValue).trim();

      if (pendingSend) {
        pendingSend = false;
        finalText = "";
        interimValue = "";
        if (text) {
          sendMessage(text);
        } else if (voiceMode) {
          window.setTimeout(function () {
            startListening();
          }, 250);
        }
        return;
      }

      if (suppressRestart) {
        suppressRestart = false;
        return;
      }

      if (voiceMode && !sending) {
        // Keep anything already heard so an unexpected stop never loses speech.
        if (text) {
          finalText = text + " ";
          interimValue = "";
          updateInterim();
        }
        window.setTimeout(function () {
          if (voiceMode && !listening && !sending) {
            startListening(!!text);
          }
        }, 300);
      }
    };

    try {
      instance.start();
    } catch (error) {
      recognition = null;
      listening = false;
      updateListeningUi(false);
      voiceBlocked = true;
      addNotice(t("micError"));
      stopVoiceMode();
    }
  }

  function stopVoiceMode() {
    voiceMode = false;
    clearSilenceTimer();
    abortRecognition();
  }

  function maybeStartVoice() {
    if (!SpeechRecognition || !lang || !isOpen) return;
    if (voiceBlocked) return;

    if (!voiceMode) {
      voiceMode = true;
      noSpeechCount = 0;
    }

    if (!listening && !botSpeaking && !sending) {
      startListening();
    }
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    if (document.body) document.body.appendChild(root);
    else document.addEventListener("DOMContentLoaded", boot, { once: true });

    if (!document.body) return;

    applyStaticStrings();

    if (lang) {
      if (messages.length === 0) beginChat();
      else setScreen("chat");
    } else setScreen("lang");

    if (config.autoOpen && !readSession(STORE.auto)) {
      writeSession(STORE.auto, "1");
      window.setTimeout(function () {
        if (!isOpen) openPanel({ focus: false });
      }, Math.max(0, config.autoOpenDelay));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
