import { useRef, useState } from 'react';
import { Mic, Send, RotateCcw, MessageCircle } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';

interface Msg {
  role: 'user' | 'bot';
  text: string;
}

// Sample replies so the experience works without a live AI connection.
function sampleAnswer(q: string, lang: string): string {
  const key = q.toLowerCase();
  const replies =
    lang === 'te'
      ? {
          water: 'పంటకు ఉదయం లేదా సాయంత్రం నీరు పెట్టండి. మట్టిలో 5 సెం.మీ లోతులో తేమ ఉంటే నీరు పెట్టవద్దు.',
          fertilizer: 'వరికి స్థానిక పరీక్ష ఆధారంగా యూరియాను 2-3 విడతలుగా వేయండి. పొలం తడిగా ఉండాలి.',
          pest: 'పత్తిలో పురుగుల కోసం మొదట వేప నూనె చల్లండి (లీటరుకు 5 మి.లీ). సాయంత్రం పిచికారీ చేయండి.',
          price: 'ఈరోజు టమాటా ధర మదనపల్లె మార్కెట్‌లో బస్తాకు ₹2,450. వివరాలకు మార్కెట్ ధరల పేజీ చూడండి.',
          default: 'మీ ప్రశ్న నాకు అర్థమైంది. సోదాహరణ సమాధానం: మీ పంట ఆరోగ్యాన్ని పరిశీలించడానికి AI పంట డాక్టర్ ఉపయోగించండి.',
        }
      : lang === 'hi'
        ? {
            water: 'फसल को सुबह या शाम को पानी दें। अगर 5 सेमी गहराई में मिट्टी नम है तो पानी न दें।',
            fertilizer: 'धान में यूरिया को 2-3 बार में बांटकर डालें। खेत में नमी होना ज़रूरी है।',
            pest: 'कपास में कीटों के लिए पहले नीम तेल (प्रति लीटर 5 मिली) छिड़कें। शाम को स्प्रे करें।',
            price: 'आज टमाटर का भाव मदनपल्ले मंडी में ₹2,450 प्रति क्विंटल है। विवरण के लिए मंडी भाव पेज देखें।',
            default: 'मैं आपका सवाल समझ गया। यह नमूना जवाब है - फसल की जांच के लिए AI फसल डॉक्टर इस्तेमाल करें।',
          }
        : {
            water: 'Water early morning or evening. If the soil is moist 5 cm deep, skip watering today.',
            fertilizer: 'For paddy, apply urea in 2-3 split doses based on soil test. Keep the field moist.',
            pest: 'For cotton pests, start with neem oil spray (5 ml per litre). Spray in the evening.',
            price: 'Today tomato price at Madanapalle market is ₹2,450 per quintal. See the Mandi Prices page.',
            default:
              'I understood your question. This is a sample reply - use the AI Crop Doctor to check plant health.',
          };
  if (/water|నీరు|पानी/.test(key)) return replies.water;
  if (/fertil|உர|खाद|ఎరువు|यूरिया|urea/.test(key)) return replies.fertilizer;
  if (/pest|कीट|పురుగు|తెగులు/.test(key)) return replies.pest;
  if (/price|भाव|ధర|mandi|मंडी|మార్కెట్/.test(key)) return replies.price;
  return replies.default;
}

export default function Assistant() {
  const { t, lang } = useApp();
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [useTyping, setUseTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const voiceSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setUseTyping(true);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: sampleAnswer(text, lang) }]);
      setUseTyping(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
    }, 900);
  };

  const toggleMic = () => {
    if (!voiceSupported) return;
    setListening((v) => !v);
    if (!listening) {
      // Demo: put a sample recognized phrase in after a moment
      setTimeout(() => {
        setListening(false);
        setInput(t.assistant.suggestions[0]);
      }, 2200);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <ScreenHeader title={t.assistant.title} subtitle={t.assistant.subtitle} />

      <main className="flex-1 px-5 py-5 max-w-lg mx-auto w-full pb-40">
        {messages.length === 0 && !listening && (
          <div className="text-center py-4 animate-fade-up">
            <MessageCircle className="w-14 h-14 text-forest-300 mx-auto mb-4" strokeWidth={1.5} />
            <p className="font-semibold text-forest-900 mb-4">{t.assistant.tryAsking}:</p>
            <div className="flex flex-col gap-2">
              {t.assistant.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => ask(s)}
                  className="bg-white border-2 border-forest-100 hover:border-forest-400 text-forest-900 text-sm font-semibold px-4 py-3 rounded-2xl text-left shadow-sm transition active:scale-[0.98]"
                >
                  "{s}"
                </button>
              ))}
            </div>
          </div>
        )}

        {listening && (
          <div className="flex flex-col items-center py-8 animate-fade-up">
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-forest-800 animate-ping opacity-30" />
              <div className="w-20 h-20 rounded-full bg-forest-800 flex items-center justify-center">
                <Mic className="w-9 h-9 text-white" />
              </div>
            </div>
            <p className="mt-6 font-semibold text-forest-900">{t.assistant.listening}</p>
          </div>
        )}

        <div className="space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  m.role === 'user'
                    ? 'bg-forest-800 text-white rounded-br-md'
                    : 'bg-white text-forest-900 rounded-bl-md border border-forest-100'
                }`}
              >
                <p className="text-[11px] font-bold opacity-60 mb-1">
                  {m.role === 'user' ? t.assistant.youSaid : t.assistant.khetiMitraReplied}
                </p>
                {m.text}
              </div>
            </div>
          ))}
          {useTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-forest-100 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-forest-300 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-forest-100 px-4 pt-4 pb-6">
        <div className="max-w-lg mx-auto space-y-3">
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="flex items-center gap-1.5 text-xs font-semibold text-forest-600 hover:text-forest-800"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear chat
            </button>
          )}
          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ask(input)}
              placeholder={voiceSupported ? t.assistant.tapToSpeak : t.assistant.notSupported}
              className="flex-1 text-base px-4 py-3 rounded-full border-2 border-forest-200 focus:border-forest-600 focus:outline-none text-forest-950 placeholder:text-forest-400"
            />
            <button
              onClick={() => ask(input)}
              disabled={!input.trim()}
              aria-label="Send"
              className="w-12 h-12 rounded-full bg-forest-800 text-white flex items-center justify-center disabled:opacity-40 hover:bg-forest-700 transition active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={toggleMic}
            className={`w-full flex flex-col items-center justify-center gap-1 py-4 rounded-2xl font-bold text-lg shadow-soft active:scale-[0.98] transition ${
              listening
                ? 'bg-red-100 text-red-700 border-2 border-red-300'
                : 'bg-leaf-400 hover:bg-leaf-300 text-forest-900'
            }`}
          >
            <Mic className="w-8 h-8" />
            <span className="text-sm">{listening ? t.assistant.tapAgainToStop : t.assistant.tapToSpeak}</span>
          </button>
          {!voiceSupported && (
            <p className="text-[11px] text-forest-600 text-center">{t.assistant.notSupported}</p>
          )}
        </div>
      </div>
    </div>
  );
}
