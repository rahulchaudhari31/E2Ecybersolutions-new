const MARATHI_WORDS = new Set(
  "आहे आहेत आहोत आणि तुम्ही तुम्हाला तुमचा तुमची आम्ही आमच्या आमचे मी मला काय कसे कशी कसा नाही होते होता करतो करते देतो देतात आपण येथे मध्ये साठी पण खूप जास्त कमी बद्दल कोणत्या कोणते किती मिळवा मिळवायचे करू शकता शकतो झाले सांगा हवे हवी हवा ची चा चे कृपया किंवा नंतर आता आज"
    .split(/\s+/)
    .filter(Boolean)
);

const HINDI_WORDS = new Set(
  "है हैं हूँ हूं और आप आपकी आपका आपको हम हमारी हमारा हमें मैं मुझे क्या कैसे कैसी कैसा नहीं में के की का को से यह ये वह वो करते करता करती देते देता देती बहुत अधिक बारे कौन कितना कितनी चाहिए सकते सकता सकती करें दें बताओ बताइए कृपया"
    .split(/\s+/)
    .filter(Boolean)
);

const MARATHI_ROMAN = new Set(
  "kay kaay kase kashi kasa aahe ahe ahet nahi mala tumhi tumhala tumcha aamhi amhi zale zhale sanga kiti madhe sathi pan khup barobar hava havi karto deto shakta shakto kara krupaya kinva nantar aata aaj".split(
    /\s+/
  )
);

const HINDI_ROMAN = new Set(
  "kya kaise kaisa kaisi hai hain nahi nahin mujhe hume humein aap aapko aapka aapki batao bataiye bataye chahiye karo kare karna kyun kyon kahan kitna kitne kitni kaun hoga hogi hota hoti wala wali mein ke ki ka ko se yeh yah wo karte karta karti bahut adhik bare baare kaun kripaya".split(
    /\s+/
  )
);

function countDevanagariWords(text, set) {
  const tokens = String(text).split(/[^\u0900-\u097F]+/);
  let count = 0;
  for (const token of tokens) {
    if (token && set.has(token)) count += 1;
  }
  return count;
}

function countRomanWords(text, set) {
  const tokens = String(text)
    .toLowerCase()
    .split(/[^a-z]+/);
  let count = 0;
  for (const token of tokens) {
    if (token && set.has(token)) count += 1;
  }
  return count;
}

export function detectLanguage(text, fallback) {
  const value = String(text || "");
  const safeFallback = fallback === "hi" || fallback === "mr" ? fallback : "en";

  if (!value.trim()) return safeFallback;

  const isDevanagari = /[\u0900-\u097F]/.test(value);

  if (isDevanagari) {
    let mr = countDevanagariWords(value, MARATHI_WORDS);
    const hi = countDevanagariWords(value, HINDI_WORDS);
    mr += (value.match(/[ळऱ]/g) || []).length * 4;
    if (mr > hi) return "mr";
    if (hi > mr) return "hi";
    return safeFallback === "mr" ? "mr" : "hi";
  }

  if (/[A-Za-z]/.test(value)) {
    const mr = countRomanWords(value, MARATHI_ROMAN);
    const hi = countRomanWords(value, HINDI_ROMAN);
    if (mr >= 2 && mr > hi) return "mr";
    if (hi >= 2 && hi > mr) return "hi";
    return "en";
  }

  return safeFallback;
}

export default detectLanguage;
