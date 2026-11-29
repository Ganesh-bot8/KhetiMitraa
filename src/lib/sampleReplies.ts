// Offline fallback answers used when Sarvam AI is not configured.
// These keep the assistant useful (browser voice + built-in tips)
// without pretending a live AI connection exists.

type LangBcp = 'te-IN' | 'hi-IN' | 'en-IN';

const REPLIES: Record<LangBcp, { test: RegExp; answer: string }[]> = {
  'te-IN': [
    {
      test: /water|నీరు|నీళ్లు/,
      answer:
        'పంటకు ఉదయం లేదా సాయంత్రం నీరు పెట్టండి. మట్టిలో 5 సెం.మీ లోతులో తేమ ఉంటే నీరు పెట్టవద్దు.',
    },
    {
      test: /fertil|ఎరువు|యూరియా|urea/i,
      answer:
        'ఎరువును 2-3 విడతలుగా పంచి వేయండి, ఒకేసారి కాదు. వేయడానికి ముందు పొలం తడిగా ఉండాలి.',
    },
    {
      test: /pest|పురుగు|తెగులు|కీటక/i,
      answer:
        'మొదట వేప నూనె చల్లండి (లీటరుకు 5 మి.లీ). సాయంత్రం పిచికారీ చేయడం మంచిది. ఎక్కువ సమస్య ఉంటే AI పంట డాక్టర్ వాడండి.',
    },
    {
      test: /price|ధర|మార్కెట్|mandi/i,
      answer:
        'ఈరోజు ధరల కోసం యాప్‌లోని మార్కెట్ ధరల పేజీ చూడండి - అక్కడ మీ దగ్గర మార్కెట్ల ధరలు ఉన్నాయి.',
    },
    {
      test: /crop|పంట/,
      answer:
        'మీ నేల, నీటి సౌకర్యం, సీజన్ తెలిస్తే మంచి పంట సూచిస్తాను. స్మార్ట్ పంట సలహాదారు పేజీ కూడా చూడండి.',
    },
    {
      test: /.*/,
      answer:
        'మీ ప్రశ్న నాకు అర్థమైంది. వివరమైన సమాధానం కోసం Sarvam AI కనెక్ట్ చేయాలి - ఇప్పుడు నేను ప్రాథమిక సలహాలు మాత్రమే ఇవ్వగలను.',
    },
  ],
  'hi-IN': [
    {
      test: /water|पानी|सिंचाई/,
      answer:
        'फसल को सुबह या शाम को पानी दें। अगर 5 सेमी गहराई में मिट्टी नम है तो पानी न दें।',
    },
    {
      test: /fertil|खाद|यूरिया|urea/i,
      answer:
        'खाद को 2-3 बार में बांटकर डालें, एक साथ नहीं। डालने से पहले खेत में नमी होना ज़रूरी है।',
    },
    {
      test: /pest|कीट|रोग|कीड़ा/,
      answer:
        'पहले नीम तेल छिड़कें (प्रति लीटर 5 मिली)। शाम को स्प्रे करें। ज़्यादा समस्या हो तो AI फसल डॉक्टर इस्तेमाल करें।',
    },
    {
      test: /price|भाव|मंडी|मार्केट/,
      answer:
        'आज के भाव के लिए यूज़ में मंडी भाव पेज देखें - वहाँ आपके पास के मंडी के दाम हैं।',
    },
    {
      test: /crop|फसल/,
      answer:
        'आपकी मिट्टी, पानी और सीज़न पता हो तो मैं सही फसल बता सकता हूँ। स्मार्ट फसल सलाहकार पेज भी देखें।',
    },
    {
      test: /.*/,
      answer:
        'मैं आपका सवाल समझ गया। विस्तृत जवाब के लिए Sarvam AI जुड़ा होना चाहिए - अभी मैं बुनियादी सलाह ही दे सकता हूँ।',
    },
  ],
  'en-IN': [
    {
      test: /water|irrigat/i,
      answer:
        'Water early morning or evening. If the soil is moist 5 cm deep, skip watering today.',
    },
    {
      test: /fertil|urea|manure/i,
      answer:
        'Split fertilizer into 2-3 doses instead of all at once. Apply on moist soil for best results.',
    },
    {
      test: /pest|insect|disease/i,
      answer:
        'Start with neem oil spray (5 ml per litre) in the evening. For a bigger problem, use the AI Crop Doctor page.',
    },
    {
      test: /price|market|mandi/i,
      answer:
        "For today's rates, open the Mandi Prices page in the app - it shows markets near your village.",
    },
    {
      test: /crop|sow|season/i,
      answer:
        'Tell me your soil, water and season and I will suggest a crop - or open the Smart Crop Advisor page.',
    },
    {
      test: /.*/,
      answer:
        'I understood your question. For detailed answers Sarvam AI needs to be connected - right now I can give basic guidance only.',
    },
  ],
};

export function sampleReply(question: string, lang: string): string {
  const table = REPLIES[(lang as LangBcp) in REPLIES ? (lang as LangBcp) : 'en-IN'];
  const q = question.trim();
  for (const r of table) {
    if (r.test.test(q)) return r.answer;
  }
  return table[table.length - 1].answer;
}
