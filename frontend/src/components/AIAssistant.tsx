'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Languages } from 'lucide-react';
import { askGemini } from '../services/ai';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'ta' | 'hi'>('en');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize chatbot welcome message
  useEffect(() => {
    resetChat(language);
  }, [language]);

  // Scroll to bottom whenever messages list changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const resetChat = (lang: 'en' | 'ta' | 'hi') => {
    let welcome = '';
    if (lang === 'ta') {
      welcome = 'வணக்கம்! பி.எஸ்.ஜி கலை மற்றும் அறிவியல் கல்லூரிக்கு உங்களை வரவேற்கிறோம். சேர்க்கை, கட்டணம், விடுதி மற்றும் உதவித்தொகை குறித்து என்னிடம் கேளுங்கள்!';
    } else if (lang === 'hi') {
      welcome = 'नमस्ते! पीएसजी कला और विज्ञान कॉलेज में आपका स्वागत है। आप मुझसे प्रवेश प्रक्रिया, पाठ्यक्रम, फीस, छात्रावास और छात्रवृत्ति के बारे में पूछ सकते हैं।';
    } else {
      welcome = "Hello! Welcome to PSG College of Arts & Science. I'm your AI Admission Assistant. Ask me anything about admissions, courses, fees, hostels, or placement statistics!";
    }

    setMessages([
      {
        sender: 'ai',
        text: welcome,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const getQuickPrompts = () => {
    if (language === 'ta') {
      return [
        { label: 'விண்ணப்பிப்பது எப்படி?', text: 'விண்ணப்பிக்க பதிவு செய்வது எப்படி?' },
        { label: 'விடுதி வசதி & கட்டணம்', text: 'விடுதி கட்டணம் எவ்வளவு?' },
        { label: 'கல்வி கட்டணங்கள்', text: 'பாடநெறி கட்டணங்கள் என்ன?' }
      ];
    }
    if (language === 'hi') {
      return [
        { label: 'आवेदन कैसे करें?', text: 'एडमिशन के लिए आवेदन कैसे करें?' },
        { label: 'हॉस्टल की फीस', text: 'छात्रावास शुल्क कितना है?' },
        { label: 'पाठ्यक्रम और शुल्क', text: 'कोर्स की फीस क्या है?' }
      ];
    }
    return [
      { label: 'How to Apply?', text: 'How do I register for admissions?' },
      { label: 'Hostel Fees', text: 'What is the hostel accommodation fee?' },
      { label: 'Tuition Fees', text: 'What are the tuition fees for self-financing courses?' },
      { label: 'Placement Record', text: 'Which companies visit and what is the highest salary package?' }
    ];
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newMsg: Message = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Query AI service
      const reply = await askGemini(text, language);
      
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Sorry, I am experiencing temporary connection problems. Please try asking again.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[360px] sm:w-[400px] h-[520px] rounded-2xl shadow-2xl overflow-hidden glass-panel border border-psg-blue/10 flex flex-col animate-float">
          {/* Header */}
          <div className="bg-psg-blue text-white px-4 py-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-gold flex items-center justify-center text-psg-blue">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">PSGCAS AI Assistant</h4>
                <span className="text-[10px] text-gray-200">24/7 Admissions Support</span>
              </div>
            </div>
            
            {/* Lang Dropdown */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/10 rounded px-1.5 py-0.5 border border-white/20">
                <Languages className="h-3.5 w-3.5 text-gold" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="bg-transparent text-[11px] font-bold text-white focus:outline-none cursor-pointer"
                >
                  <option value="en" className="text-dark-navy font-semibold">EN</option>
                  <option value="ta" className="text-dark-navy font-semibold">தமிழ்</option>
                  <option value="hi" className="text-dark-navy font-semibold">हिन्दी</option>
                </select>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 hover:bg-white/10 text-white/80 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-bg/60">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-psg-blue text-white rounded-tr-none'
                      : 'bg-white text-dark-navy border border-gray-100 rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 bg-white/70 border border-gray-100 rounded-2xl px-4 py-3 w-[70px] shadow-sm">
                <span className="h-2 w-2 bg-psg-blue rounded-full animate-bounce"></span>
                <span className="h-2 w-2 bg-psg-blue rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="h-2 w-2 bg-psg-blue rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="px-4 py-2 bg-white/90 border-t border-gray-100 flex flex-wrap gap-2">
            {getQuickPrompts().map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(prompt.text)}
                className="text-[11px] font-semibold text-psg-blue bg-psg-blue/5 border border-psg-blue/10 hover:bg-psg-blue/10 hover:border-psg-blue/20 rounded-full px-2.5 py-1 transition-all duration-200"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Input Panel */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 bg-white border-t border-gray-100 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={language === 'ta' ? 'கேள்வியைத் தட்டச்சு செய்க...' : language === 'hi' ? 'अपना प्रश्न पूछें...' : 'Type your question here...'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 text-sm bg-neutral-bg border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-psg-blue/20 text-dark-navy"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="h-10 w-10 rounded-xl bg-psg-blue text-white flex items-center justify-center hover:bg-royal-blue disabled:opacity-50 transition-colors shadow-md shadow-psg-blue/15"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full bg-psg-blue text-white flex items-center justify-center hover:bg-royal-blue shadow-2xl border-2 border-gold cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 glow-accent"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
