import * as React from 'react';
import { useState } from 'react';
import { MessageCircle, X, Send, Globe } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const languages = {
  en: 'English',
  hi: 'हिंदी',
  bn: 'বাংলা',
  ta: 'தமிழ்',
  ml: 'മലയാളം',
  or: 'ଓଡ଼ିଆ'
};

const botResponses = {
  en: {
    greeting: "Hello! I'm your health assistant. How can I help you today?",
    hello: "Hello! Welcome to Migrant HealthConnect. I can help you with appointments, medicines, health records, vaccinations, and emergencies. What would you like to know?",
    appointment: "To book an appointment, please go to 'Consult Doctor' section in your app.",
    records: "You can view your health records in the 'My Records' section.",
    emergency: "For medical emergencies, please call 102 or visit the nearest hospital.",
    vaccination: "Check your vaccination status in the 'Health Records' → 'Vaccinations' tab.",
    medicine: "For medicine-related queries: (1) Check your prescriptions in 'My Records'. (2) For dosage or side effects, consult a doctor via 'Consult Doctor'. (3) Never take medicines without a prescription. Need help finding a doctor?",
    fallback: "I can help with: appointments, medicines, health records, vaccinations, and emergencies. Try asking something like 'how to book doctor' or 'medicine information'."
  },
  hi: {
    greeting: "नमस्ते! मैं आपका स्वास्थ्य सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
    hello: "नमस्ते! Migrant HealthConnect में आपका स्वागत है। मैं अपॉइंटमेंट, दवाइयां, हेल्थ रिकॉर्ड, टीकाकरण और इमरजेंसी में मदद कर सकता हूं। आप क्या जानना चाहते हैं?",
    appointment: "अपॉइंटमेंट बुक करने के लिए, कृपया अपने ऐप में 'डॉक्टर से सलाह' सेक्शन पर जाएं।",
    records: "आप 'मेरे रिकॉर्ड' सेक्शन में अपने स्वास्थ्य रिकॉर्ड देख सकते हैं।",
    emergency: "मेडिकल इमरजेंसी के लिए, कृपया 102 पर कॉल करें या निकटतम अस्पताल जाएं।",
    vaccination: "अपना टीकाकरण स्टेटस 'हेल्थ रिकॉर्ड्स' → 'टीकाकरण' टैब में चेक करें।",
    medicine: "दवाइयों के लिए: (1) 'मेरे रिकॉर्ड' में प्रिस्क्रिप्शन देखें। (2) डोज़ या साइड इफेक्ट के लिए 'डॉक्टर से सलाह' लें। (3) बिना प्रिस्क्रिप्शन दवा न लें।",
    fallback: "मैं इनमें मदद कर सकता हूं: अपॉइंटमेंट, दवाइयां, रिकॉर्ड, टीकाकरण, इमरजेंसी। कोशिश करें: 'डॉक्टर बुक करने के लिए' या 'दवाई की जानकारी'।"
  },
  bn: { greeting: "নমস্কার! আমি আপনার স্বাস্থ্য সহায়ক।", hello: "নমস্কার! আপনাকে স্বাগতম।", appointment: "অ্যাপয়েন্টমেন্ট বুক করতে 'Consult Doctor' সেকশনে যান।", records: "'My Records' সেকশনে আপনার রেকর্ড দেখুন।", emergency: "জরুরি অবস্থায় 102 ডাকুন।", vaccination: "'Health Records' → 'Vaccinations' ট্যাবে চেক করুন।", medicine: "ওষুধের জন্য 'My Records' এ প্রেসক্রিপশন দেখুন। ডোজ জানতে ডাক্তারের সাথে পরামর্শ করুন।", fallback: "অ্যাপয়েন্টমেন্ট, ওষুধ, রেকর্ড, টিকা, জরুরি - এর মধ্যে জিজ্ঞাসা করুন।" },
  ta: { greeting: "வணக்கம்! நான் உங்கள் சுகாதார உதவியாளர்.", hello: "வணக்கம்! உங்களை வரவேற்கிறோம்.", appointment: "'Consult Doctor' பிரிவில் செல்லுங்கள்.", records: "'My Records' இல் பார்க்கலாம்.", emergency: "அவசரத்தில் 102 அழைக்கவும்.", vaccination: "'Health Records' → 'Vaccinations' பார்க்கவும்.", medicine: "மருந்துகள்: 'My Records' இல் பரிசீலிக்கவும். மருந்து அளவு டாக்டரிடம் கேளுங்கள்.", fallback: "அப்பாயின்ட்மென்ட், மருந்து, ரெக்கார்ட்ஸ், தடுப்பூசி, அவசரம் - கேளுங்கள்." },
  ml: { greeting: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ആരോഗ്യ സഹായിയാണ്.", hello: "നമസ്കാരം! സ്വാഗതം.", appointment: "'Consult Doctor' സെക്ഷനിലേക്ക് പോകുക.", records: "'My Records' ൽ നോക്കുക.", emergency: "എമർജൻസിയിൽ 102 അഭ്യർത്ഥിക്കുക.", vaccination: "'Health Records' → 'Vaccinations' നോക്കുക.", medicine: "മരുന്നുകൾ: 'My Records' ൽ പ്രെസ്ക്രിപ്ഷൻ നോക്കുക. ഡോസേജ് ഡോക്ടറെ സമീപിക്കുക.", fallback: "അപ്പോയിന്റ്മെന്റ്, മരുന്ന്, റെക്കോർഡ്, വാക്സിനേഷൻ, എമർജൻസി - ചോദിക്കുക." },
  or: { greeting: "ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ।", hello: "ନମସ୍କାର! ସ୍ୱାଗତମ୍।", appointment: "'Consult Doctor' ବିଭାଗରେ ଯାଆନ୍ତୁ।", records: "'My Records' ରେ ଦେଖନ୍ତୁ।", emergency: "ଜରୁରୀ ଅବସ୍ଥାରେ 102 କଲ୍ କରନ୍ତୁ।", vaccination: "'Health Records' → 'Vaccinations' ଚେକ୍ କରନ୍ତୁ।", medicine: "ଔଷଧ: 'My Records' ରେ ଦେଖନ୍ତୁ। ଡୋଜ୍ ଡାକ୍ତରଙ୍କଠାରୁ ଜାଣନ୍ତୁ।", fallback: "ଆପଣ୍ଟମେଣ୍ଟ, ଔଷଧ, ରେକର୍ଡ, ଟିକା, ଜରୁରୀ - ପଚାରନ୍ତୁ।" }
};

export function MultilingualChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<keyof typeof languages>('en');

  const addMessage = (text: string, isBot: boolean = false) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      isBot,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      addMessage(inputMessage);
      
      // Bot response logic - supports greetings, medicines, appointments, etc.
      const responses = botResponses[selectedLanguage as keyof typeof botResponses] || botResponses.en;
      const r = responses as Record<string, string>;
      let botResponse = r.fallback || responses.greeting;
      
      const lowerInput = inputMessage.toLowerCase().trim().replace(/[!?.,]/g, '');
      const greetingWords = ['hii', 'hello', 'hey', 'namaste', 'namaskar', 'hi there', 'good morning', 'good evening', 'gm', 'hey there', 'hola', 'sup'];
      const shortGreetings = ['hi', 'hii', 'hey', 'hello'];
      const isShortGreeting = shortGreetings.includes(lowerInput) || (lowerInput.length <= 20 && shortGreetings.some(w => lowerInput.startsWith(w)));
      const isGreeting = isShortGreeting || greetingWords.some(w => lowerInput === w || lowerInput.startsWith(w + ' ') || lowerInput.startsWith(w));
      const isMedicine = ['medicine', 'medicines', 'medication', 'pill', 'pills', 'dosage', 'prescription', 'drug', 'drugs', 'tablet', 'tablets'].some(k => lowerInput.includes(k));
      
      if (isGreeting) {
        botResponse = r.hello || responses.greeting;
      } else if (isMedicine) {
        botResponse = r.medicine || r.fallback || responses.greeting;
      } else if (lowerInput.includes('appointment') || lowerInput.includes('doctor') || lowerInput.includes('book')) {
        botResponse = r.appointment || responses.greeting;
      } else if (lowerInput.includes('record') || lowerInput.includes('history') || lowerInput.includes('health record')) {
        botResponse = r.records || responses.greeting;
      } else if (lowerInput.includes('emergency') || lowerInput.includes('urgent') || lowerInput.includes('ambulance')) {
        botResponse = r.emergency || responses.greeting;
      } else if (lowerInput.includes('vaccination') || lowerInput.includes('vaccine') || lowerInput.includes('vaccinated')) {
        botResponse = r.vaccination || responses.greeting;
      }
      
      setTimeout(() => {
        addMessage(botResponse, true);
      }, 1000);
      
      setInputMessage('');
    }
  };

  const initializeChat = () => {
    if (messages.length === 0) {
      const responses = botResponses[selectedLanguage as keyof typeof botResponses] || botResponses.en;
      addMessage(responses.greeting, true);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => {
          setIsOpen(true);
          initializeChat();
        }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg z-50"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 h-96 bg-white shadow-xl z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-blue-600 text-white rounded-t-lg">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Health Assistant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedLanguage} onValueChange={(value: keyof typeof languages) => setSelectedLanguage(value)}>
                <SelectTrigger className="w-20 h-8 text-xs bg-blue-700 border-blue-500 text-white">
                  <Globe className="w-3 h-3" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(languages).map(([code, name]) => (
                    <SelectItem key={code} value={code}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0 text-white hover:bg-blue-700"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs p-3 rounded-lg ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}