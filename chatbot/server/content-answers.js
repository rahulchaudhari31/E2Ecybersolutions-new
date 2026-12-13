import company from "./company.js";

const NAME = company.name;
const PHONE = company.phone;
const EMAIL = company.email;
const ADDRESS = `${company.address.line1}, ${company.address.city}, ${company.address.postcode}, ${company.address.country}`;

const TEXTS = {
  en: {
    greeting:
      "Hello{name}! How can I help you today? You can ask about our services, about {company}, or how to get a free quote.",
    thanks: "You're welcome{name}! Is there anything else I can help you with?",
    contact: "You can call us on {phone} or email {email}.",
    address: "Our office is at {address}.",
    hours:
      "Our opening hours are not listed on the website. Please call {phone} or email {email} to confirm availability.",
    about:
      "{company} is an integrated web development, digital marketing and creative agency in Birmingham. It is the digital wing of {parent}. The team has over 10 years of experience and 1000+ clients, working with start-ups to popular local brands in the Midlands.",
    quote:
      "I'd be happy to arrange a free quote. Please share your name, phone number and what you need, one at a time. You can also call {phone} or email {email}.",
    overview:
      "We work across three areas. Design and Development: web development, web design, mobile apps, ecommerce, CMS, WordPress and website management. Digital Marketing: SEO, PPC, social media, email, analytics and digital strategy. Creative: branding, content writing, graphic design and video production. Would you like details on any one of these?",
    design:
      "For Design and Development we cover web development, web design, mobile app design and development, ecommerce websites, content management systems, WordPress websites, and ongoing website management. These are fast, secure and reliable builds.",
    marketing:
      "For Digital Marketing we cover digital marketing strategy, SEO, analytics and growth marketing, PPC management, social media marketing, and email marketing.",
    creative:
      "For Creative work we cover branding and communication strategy, content writing, graphic design, and video production.",
    sorry:
      "Sorry, I don't have that information right now. Please call {phone} or email {email} and our team will be happy to help.",
  },
  hi: {
    greeting:
      "नमस्ते{name}! मैं आज आपकी कैसे मदद कर सकता हूँ? आप हमारी सेवाओं, {company} के बारे में या मुफ़्त कोटेशन कैसे पाएं, इस बारे में पूछ सकते हैं।",
    thanks: "आपका स्वागत है{name}! क्या मैं किसी और चीज़ में मदद कर सकता हूँ?",
    contact: "आप हमें {phone} पर कॉल कर सकते हैं या {email} पर ईमेल कर सकते हैं।",
    address: "हमारा कार्यालय {address} में है।",
    hours:
      "हमारे कार्यालय का समय वेबसाइट पर नहीं दिया गया है। कृपया उपलब्धता के लिए {phone} पर कॉल करें या {email} पर ईमेल करें।",
    about:
      "{company} बर्मिंघम में एक इंटीग्रेटेड वेब डेवलपमेंट, डिजिटल मार्केटिंग और क्रिएटिव एजेंसी है। यह {parent} की डिजिटल विंग है। टीम के पास 10 वर्षों से अधिक का अनुभव और 1000+ क्लाइंट हैं, स्टार्ट-अप से लेकर मिडलैंड्स के लोकप्रिय लोकल ब्रांड्स तक।",
    quote:
      "मैं आपके लिए मुफ़्त कोटेशन की व्यवस्था कर सकता हूँ। कृपया अपना नाम, फ़ोन नंबर और आपको क्या चाहिए, एक-एक करके बताएं। आप {phone} पर कॉल या {email} पर ईमेल भी कर सकते हैं।",
    overview:
      "हम तीन क्षेत्रों में काम करते हैं। डिज़ाइन और डेवलपमेंट: वेब डेवलपमेंट, वेब डिज़ाइन, मोबाइल ऐप, ईकॉमर्स, CMS, वर्डप्रेस और वेबसाइट मैनेजमेंट। डिजिटल मार्केटिंग: SEO, PPC, सोशल मीडिया, ईमेल, एनालिटिक्स और डिजिटल स्ट्रैटेजी। क्रिएटिव: ब्रांडिंग, कंटेंट राइटिंग, ग्राफ़िक डिज़ाइन और वीडियो प्रोडक्शन। क्या आप किसी एक के बारे में और जानना चाहेंगे?",
    design:
      "डिज़ाइन और डेवलपमेंट में हम वेब डेवलपमेंट, वेब डिज़ाइन, मोबाइल ऐप डिज़ाइन और डेवलपमेंट, ईकॉमर्स वेबसाइट, कंटेंट मैनेजमेंट सिस्टम, वर्डप्रेस वेबसाइट और वेबसाइट मैनेजमेंट करते हैं। ये तेज़, सुरक्षित और भरोसेमंद वेबसाइट होती हैं।",
    marketing:
      "डिजिटल मार्केटिंग में हम डिजिटल मार्केटिंग स्ट्रैटेजी, SEO, एनालिटिक्स और ग्रोथ मार्केटिंग, PPC मैनेजमेंट, सोशल मीडिया मार्केटिंग और ईमेल मार्केटिंग करते हैं।",
    creative:
      "क्रिएटिव में हम ब्रांडिंग और कम्युनिकेशन स्ट्रैटेजी, कंटेंट राइटिंग, ग्राफ़िक डिज़ाइन और वीडियो प्रोडक्शन करते हैं।",
    sorry:
      "क्षमा करें, यह जानकारी मेरे पास नहीं है। कृपया {phone} पर कॉल करें या {email} पर ईमेल करें, हमारी टीम आपकी मदद करेगी।",
  },
  mr: {
    greeting:
      "नमस्कार{name}! मी आज तुम्हाला कशी मदत करू शकतो? तुम्ही आमच्या सेवा, {company} बद्दल किंवा मोफत कोटेशन कसे मिळवायचे याबद्दल विचारू शकता.",
    thanks: "आपले स्वागत आहे{name}! अजून काही मदत हवी आहे का?",
    contact: "तुम्ही आम्हाला {phone} वर कॉल करू शकता किंवा {email} वर ईमेल करू शकता.",
    address: "आमचे कार्यालय {address} येथे आहे.",
    hours:
      "आमच्या कार्यालयाच्या वेळा वेबसाइटवर दिलेल्या नाहीत. कृपया उपलब्धतेसाठी {phone} वर कॉल करा किंवा {email} वर ईमेल करा.",
    about:
      "{company} ही बर्मिंगहॅममधील एक इंटिग्रेटेड वेब डेव्हलपमेंट, डिजिटल मार्केटिंग आणि क्रिएटिव्ह एजन्सी आहे. ही {parent} ची डिजिटल विंग आहे. टीमला 10 वर्षांहून अधिक अनुभव आणि 1000+ क्लायंट आहेत, स्टार्ट-अपपासून मिडलंड्समधील लोकप्रिय स्थानिक ब्रँडपर्यंत.",
    quote:
      "मी तुमच्यासाठी मोफत कोटेशन मिळवून देऊ शकतो. कृपया तुमचे नाव, फोन नंबर आणि तुम्हाला काय हवे आहे, एक-एक करून सांगा. तुम्ही {phone} वर कॉल किंवा {email} वर ईमेल देखील करू शकता.",
    overview:
      "आम्ही तीन क्षेत्रांमध्ये काम करतो. डिझाइन आणि डेव्हलपमेंट: वेब डेव्हलपमेंट, वेब डिझाइन, मोबाइल अ‍ॅप, ईकॉमर्स, CMS, वर्डप्रेस आणि वेबसाइट मॅनेजमेंट. डिजिटल मार्केटिंग: SEO, PPC, सोशल मीडिया, ईमेल, अ‍ॅनालिटिक्स आणि डिजिटल स्ट्रॅटेजी. क्रिएटिव्ह: ब्रँडिंग, कंटेंट रायटिंग, ग्राफिक डिझाइन आणि व्हिडिओ प्रोडक्शन. तुम्हाला यापैकी कोणत्याही एकाबद्दल अधिक जाणून घ्यायचे आहे का?",
    design:
      "डिझाइन आणि डेव्हलपमेंटमध्ये आम्ही वेब डेव्हलपमेंट, वेब डिझाइन, मोबाइल अ‍ॅप डिझाइन आणि डेव्हलपमेंट, ईकॉमर्स वेबसाइट्स, कंटेंट मॅनेजमेंट सिस्टम्स, वर्डप्रेस वेबसाइट्स आणि वेबसाइट मॅनेजमेंट करतो. या वेगवान, सुरक्षित आणि विश्वासार्ह वेबसाइट्स असतात.",
    marketing:
      "डिजिटल मार्केटिंगमध्ये आम्ही डिजिटल मार्केटिंग स्ट्रॅटेजी, SEO, अ‍ॅनालिटिक्स आणि ग्रोथ मार्केटिंग, PPC मॅनेजमेंट, सोशल मीडिया मार्केटिंग आणि ईमेल मार्केटिंग करतो.",
    creative:
      "क्रिएटिव्हमध्ये आम्ही ब्रँडिंग आणि कम्युनिकेशन स्ट्रॅटेजी, कंटेंट रायटिंग, ग्राफिक डिझाइन आणि व्हिडिओ प्रोडक्शन करतो.",
    sorry:
      "क्षमस्व, ही माहिती माझ्याकडे नाही. कृपया {phone} वर कॉल करा किंवा {email} वर ईमेल करा, आमची टीम तुम्हाला मदत करेल.",
  },
};

const KEYWORDS = {
  greeting: ["hello", "hi", "hey", "namaskar", "namaste", "नमस्कार", "नमस्ते", "हॅलो", "हाय"],
  thanks: ["thanks", "thank you", "thankyou", "धन्यवाद", "आभारी", "शुक्रिया"],
  quote: [
    "quote", "quotation", "price", "pricing", "cost", "charge", "charges", "how much", "free review",
    "कोटेशन", "किंमत", "दर", "किती", "मूल्य", "कीमत", "कितना", "रेट", "क्वोट",
  ],
  design: [
    "web development", "web design", "website", "websites", "mobile app", "app development",
    "ecommerce", "e-commerce", "cms", "wordpress", "website management", "design and development",
    "डेव्हलपमेंट", "वेबसाइट", "वेब डिझाइन", "मोबाइल", "ईकॉमर्स", "वर्डप्रेस", "डिज़ाइन", "डेवलपमेंट", "वेब",
  ],
  marketing: [
    "digital marketing", "seo", "ppc", "social media", "email marketing", "analytics",
    "digital strategy", "growth marketing", "marketing",
    "मार्केटिंग", "सोशल", "एसईओ", "जाहिरात", "मार्केटिंग",
  ],
  creative: [
    "creative", "branding", "content writing", "graphic design", "video production", "video",
    "ब्रँडिंग", "ब्रांडिंग", "कंटेंट", "ग्राफिक", "व्हिडिओ", "वीडियो", "क्रिएटिव्ह", "क्रिएटिव",
  ],
  hours: ["hours", "hour", "opening", "open", "timing", "timings", "time", "वेळ", "वेळा", "समय", "खुला", "खुल", "कब"],
  address: [
    "address", "location", "located", "where", "office", "पत्ता", "ठिकाण", "कुठे", "कार्यालय", "ऑफिस",
    "पता", "कहाँ", "स्थान", "दफ्तर",
  ],
  contact: [
    "phone", "call", "number", "email", "mail", "contact", "reach", "talk to",
    "फोन", "कॉल", "ईमेल", "मेल", "नंबर", "संपर्क", "संपर्क करा",
  ],
  about: ["about", "who are you", "company", "e2e", "बद्दल", "बारे", "कंपनी", "कोण", "कौन"],
  overview: [
    "service", "services", "offer", "offers", "what do you do", "what you do", "work",
    "सेवा", "सर्व्हिस", "काम", "काय करता", "क्या करते", "क्या काम",
  ],
};

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasKeyword(text, words) {
  for (const word of words) {
    if (/^[\x00-\x7F]+$/.test(word)) {
      const re = new RegExp(`\\b${escapeRegex(word)}\\b`, "i");
      if (re.test(text)) return true;
    } else if (text.includes(word)) {
      return true;
    }
  }
  return false;
}

function fill(template, lang, clientName) {
  const name = clientName ? (lang === "en" ? `, ${clientName}` : ` ${clientName}`) : "";
  return template
    .replace(/\{name\}/g, name)
    .replace(/\{company\}/g, NAME)
    .replace(/\{parent\}/g, company.parentBrand)
    .replace(/\{phone\}/g, PHONE)
    .replace(/\{email\}/g, EMAIL)
    .replace(/\{address\}/g, ADDRESS);
}

export function answerFromContent(text, lang, clientName) {
  const language = TEXTS[lang] ? lang : "en";
  const table = TEXTS[language];
  const message = String(text || "").toLowerCase();

  let key = "sorry";
  if (hasKeyword(message, KEYWORDS.greeting)) key = "greeting";
  else if (hasKeyword(message, KEYWORDS.thanks)) key = "thanks";
  else if (hasKeyword(message, KEYWORDS.quote)) key = "quote";
  else if (hasKeyword(message, KEYWORDS.design)) key = "design";
  else if (hasKeyword(message, KEYWORDS.marketing)) key = "marketing";
  else if (hasKeyword(message, KEYWORDS.creative)) key = "creative";
  else if (hasKeyword(message, KEYWORDS.hours)) key = "hours";
  else if (hasKeyword(message, KEYWORDS.address)) key = "address";
  else if (hasKeyword(message, KEYWORDS.contact)) key = "contact";
  else if (hasKeyword(message, KEYWORDS.overview)) key = "overview";
  else if (hasKeyword(message, KEYWORDS.about)) key = "about";

  return fill(table[key], language, clientName);
}

export default answerFromContent;
