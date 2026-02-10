
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  User as UserIcon, 
  Loader2, 
  Globe,
  ExternalLink
} from 'lucide-react';
import { Asset, UserRole } from '../types';

interface SmartAssistantProps {
  assets: Asset[];
  role: UserRole;
}

const SmartAssistant: React.FC<SmartAssistantProps> = ({ assets, role }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string; sources?: any[] }[]>([
    { role: 'ai', content: `Selamat datang! Saya Asisten Pintar SPAS. Bagaimana saya boleh bantu anda menguruskan aset sekolah hari ini?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Ringkasan aset untuk konteks AI
      const assetContext = assets.map(a => `${a.name} di ${a.location} (${a.status})`).join(', ');

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Konteks: Anda adalah Asisten Pintar untuk Sistem Pendaftaran Aset Sekolah (SPAS) SMK Zainab (2). 
        Peranan Pengguna: ${role}. 
        Data Aset Semasa: ${assetContext.substring(0, 1000)}...
        
        Soalan Pengguna: ${userMessage}`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "Maaf, saya tidak dapat memproses maklumat tersebut sekarang.";
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

      setMessages(prev => [...prev, { role: 'ai', content: text, sources }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Maaf, berlaku ralat sambungan ke otak AI saya. Sila cuba sebentar lagi." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] no-print">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center group ${
          isOpen ? 'bg-red-500 rotate-90' : 'bg-blue-600 hover:scale-110 active:scale-95'
        }`}
      >
        {isOpen ? <X className="text-white w-6 h-6" /> : <MessageSquare className="text-white w-6 h-6 group-hover:animate-pulse" />}
        {!isOpen && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full animate-bounce">
            AI
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-sm uppercase tracking-widest">Asisten Pintar</h3>
              <p className="text-[10px] font-bold text-blue-100 uppercase opacity-80">Sentiasa Sedia Membantu</p>
            </div>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-gray-50/50"
          >
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none font-medium' 
                    : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-none font-medium'
                }`}>
                  <div className="flex items-center gap-2 mb-1 opacity-60">
                    {msg.role === 'user' ? <UserIcon className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                    <span className="text-[9px] font-black uppercase tracking-widest">{msg.role === 'user' ? 'Anda' : 'SPAS AI'}</span>
                  </div>
                  {msg.content}

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                      <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Sumber Rujukan:
                      </p>
                      {msg.sources.map((src, idx) => src.web && (
                        <a 
                          key={idx} 
                          href={src.web.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-[9px] font-bold text-blue-800 transition-colors"
                        >
                          <span className="truncate mr-2">{src.web.title || src.web.uri}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              placeholder="Tanya sesuatu..."
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xs font-bold"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              type="submit"
              disabled={isTyping || !input.trim()}
              className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg active:scale-90"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SmartAssistant;
