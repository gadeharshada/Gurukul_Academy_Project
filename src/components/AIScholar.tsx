
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Bot, Send, X, Minimize2, Sparkles, Image as ImageIcon, Camera, Loader2, AlertCircle } from 'lucide-react';
import { Message } from '../types';

const AIScholar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Pranam! I am your Gurukul Scholar AI. How can I assist you with your studies today? You can even upload a photo of a math problem or diagram!' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{data: string, mimeType: string} | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      setSelectedImage({
        data: base64,
        mimeType: file.type
      });
    };
    reader.readAsDataURL(file);
  };

  const checkApiKey = async () => {
    try {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
      }
    } catch (e) {
      console.error("Key selection failed", e);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isTyping) return;

    const userMessage: Message = { 
      role: 'user', 
      content: input + (selectedImage ? ' [Attached Image]' : '') 
    };
    
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    const currentImage = selectedImage;
    
    setInput('');
    setSelectedImage(null);
    setIsTyping(true);

    try {
      // Premium models for "Scholar" level reasoning
      const modelName = currentImage ? 'gemini-3-pro-image-preview' : 'gemini-3-pro-preview';
      
      // Ensure key selection for high-quality models
      await checkApiKey();

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const parts: any[] = [];
      if (currentImage) {
        parts.push({
          inlineData: {
            data: currentImage.data,
            mimeType: currentImage.mimeType
          }
        });
      }
      if (currentInput) {
        parts.push({ text: currentInput });
      } else if (currentImage) {
        parts.push({ text: "Please analyze this educational image or problem and solve it step-by-step." });
      }

      const response = await ai.models.generateContent({
        model: modelName,
        contents: [{ parts }],
        config: {
          systemInstruction: 'You are an expert tutor at Gurukul Classes. You specialize in Grade 10-12 subjects (Physics, Chemistry, Maths, Biology), JEE (Main/Adv), NEET, and MHTCET. Provide detailed, step-by-step reasoning for problems. Use LaTeX style for formulas if possible. If an image is provided, identify the diagram or question and solve it with conceptual clarity. Maintain a "Gurukul" vibe: respectful, encouraging, and scholarly.',
          thinkingConfig: { thinkingBudget: currentImage ? 16384 : 32768 }
        }
      });

      const assistantMessage: Message = { 
        role: 'assistant', 
        content: response.text || "I've analyzed the query but couldn't generate a specific response. Could you provide more details?" 
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('AI Error:', error);
      let errorMsg = 'I am currently having trouble connecting to the digital library.';
      
      if (error.message?.includes("Requested entity was not found")) {
        errorMsg = "My premium thinking modules need an API key update. Let's try selecting it again.";
        await (window as any).aistudio.openSelectKey();
      }
      
      setMessages(prev => [...prev, { role: 'assistant', content: errorMsg }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-20 md:bottom-8 right-6 z-[100] transition-all">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-4 rounded-2xl shadow-2xl flex items-center space-x-3 transition group relative"
        >
          <div className="relative">
            <Bot size={28} />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
          </div>
          <span className="font-bold hidden md:inline">Scholar AI Solver</span>
        </button>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 w-[90vw] md:w-[450px] h-[600px] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
          {/* Header */}
          <div className="bg-slate-900 dark:bg-slate-950 p-5 text-white flex justify-between items-center border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="bg-amber-500 p-2 rounded-xl">
                <Sparkles size={20} className="text-slate-900" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Gurukul Scholar</h4>
                <div className="flex items-center text-[10px] text-amber-400 font-black uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5"></span>
                  Online - JEE/NEET Expert
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-lg transition">
              <Minimize2 size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-slate-50 dark:bg-slate-950/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none' 
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-tl-none'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-700">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Selected Image Preview */}
          {selectedImage && (
            <div className="px-6 py-2 bg-slate-100 dark:bg-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 rounded border border-slate-300 dark:border-slate-600 overflow-hidden">
                  <img src={`data:${selectedImage.mimeType};base64,${selectedImage.data}`} alt="Selected" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs font-medium text-slate-500">Image attached</span>
              </div>
              <button onClick={() => setSelectedImage(null)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                <X size={16} />
              </button>
            </div>
          )}

          {/* Input */}
          <div className="p-6 bg-white dark:bg-slate-900 border-t dark:border-slate-800">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-3 text-slate-400 hover:text-amber-500 transition rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 border dark:border-slate-800"
                title="Upload problem image"
              >
                <ImageIcon size={20} />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask a question or upload a photo..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl py-3 pl-4 pr-12 text-sm dark:text-white outline-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-amber-500 transition"
                />
                <button 
                  onClick={handleSend}
                  disabled={isTyping || (!input.trim() && !selectedImage)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-amber-500 text-slate-900 rounded-lg hover:bg-amber-600 disabled:opacity-50 transition"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
              <AlertCircle size={10} className="mr-1" />
              Gurukul Classes AI Mentorship
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIScholar;
