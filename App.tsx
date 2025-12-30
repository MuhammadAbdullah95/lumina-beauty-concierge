
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PRODUCTS } from './constants';
import { Message, OrderStep, Product } from './types';
import { processOrderRequest } from './services/geminiService';
import { ShoppingBag, Sparkles, Send, CheckCircle2, Receipt } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [orderStep, setOrderStep] = useState<OrderStep>(OrderStep.INITIAL);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initial Greeting
  useEffect(() => {
    const greet = async () => {
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      const initialMessage: Message = {
        role: 'assistant',
        content: "Welcome to Lumina Beauty. Our curated collection is available for your perusal until December 30, 2025.",
        timestamp: new Date()
      };
      const promptMessage: Message = {
        role: 'assistant',
        content: "Which product you want to order?",
        timestamp: new Date()
      };
      setMessages([initialMessage, promptMessage]);
      setOrderStep(OrderStep.AWAITING_SELECTION);
      setIsTyping(false);
    };
    greet();
  }, []);

  // Auto scroll chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    if (orderStep === OrderStep.AWAITING_SELECTION) {
      const productNo = parseInt(currentInput);
      const product = PRODUCTS.find(p => p.no === productNo);

      if (product) {
        setSelectedProduct(product);
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const billMessage: Message = {
          role: 'assistant',
          content: `Total Bill: $${product.price.toFixed(2)}`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, billMessage]);
        
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        const confirmMessage: Message = {
          role: 'assistant',
          content: "Order confirm",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, confirmMessage]);
        setOrderStep(OrderStep.CONFIRMED);
      } else {
        const geminiResponse = await processOrderRequest(currentInput);
        const errorMsg: Message = {
          role: 'assistant',
          content: geminiResponse || "I couldn't find that product. Please enter a number between 1 and 10.",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMsg]);
      }
    } else if (orderStep === OrderStep.CONFIRMED) {
      const resetMsg: Message = {
        role: 'assistant',
        content: "Your order is being processed. Would you like to order something else? Which product you want to order?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, resetMsg]);
      setOrderStep(OrderStep.AWAITING_SELECTION);
      setSelectedProduct(null);
    }

    setIsTyping(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-5xl flex flex-col items-center mb-12 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="text-amber-600 w-6 h-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">LUMINA</h1>
          <Sparkles className="text-amber-600 w-6 h-6" />
        </div>
        <p className="text-gray-500 uppercase tracking-[0.2em] text-xs font-semibold">Haute Cosméto-Dermatologie</p>
        <div className="h-px w-24 bg-amber-200 mt-6 mb-2"></div>
        <p className="text-amber-800 text-sm italic font-medium">Valid until December 30, 2025</p>
      </header>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Product Catalog Column */}
        <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-amber-50 h-full">
          <div className="bg-amber-50 p-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-amber-900 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6" /> Our Curated Collection
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Product No.</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Product Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {PRODUCTS.map((product) => (
                  <tr key={product.no} className={`hover:bg-amber-50/30 transition-colors ${selectedProduct?.no === product.no ? 'bg-amber-50' : ''}`}>
                    <td className="px-6 py-5">
                      <span className="bg-gray-100 text-gray-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                        {product.no}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-semibold text-gray-800">{product.name}</div>
                      <div className="text-xs text-gray-400 mt-1">{product.category} — {product.description}</div>
                    </td>
                    <td className="px-6 py-5 text-right font-bold text-amber-700">
                      ${product.price.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Concierge Interface Column */}
        <section className="bg-[#1a1a1a] rounded-3xl shadow-2xl overflow-hidden border border-gray-800 flex flex-col h-[700px]">
          {/* Concierge Header */}
          <div className="p-6 border-b border-gray-800 flex items-center gap-4 bg-black/40">
            <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center shadow-lg shadow-amber-900/20">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-medium">Beauty Concierge</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Online & Ready</span>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-gradient-to-b from-transparent to-black/20">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                <div className={`max-w-[85%] p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-amber-600 text-white rounded-tr-none' 
                    : 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
                  
                  {/* Decorative icon for specific messages */}
                  {msg.content.includes('Total Bill') && (
                    <div className="mt-2 pt-2 border-t border-white/10 flex items-center gap-2 text-xs opacity-80">
                      <Receipt className="w-3 h-3" /> Digital Invoice Attached
                    </div>
                  )}
                  {msg.content.includes('Order confirm') && (
                    <div className="mt-2 pt-2 border-t border-white/10 flex items-center gap-2 text-xs text-green-400">
                      <CheckCircle2 className="w-3 h-3" /> Transaction Success
                    </div>
                  )}
                  
                  <div className={`text-[10px] mt-2 opacity-40 uppercase tracking-tighter ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-gray-800 p-4 rounded-2xl rounded-tl-none border border-gray-700">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 bg-black/40 border-t border-gray-800">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Enter product number (1-10)..."
                className="w-full bg-gray-900 border border-gray-700 text-white pl-4 pr-12 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-600/50 transition-all placeholder:text-gray-600 text-sm"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping || !input.trim()}
                className="absolute right-2 p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[10px] text-gray-500 text-center mt-4 uppercase tracking-[0.2em]">Secure Checkout System</p>
          </div>
        </section>
      </div>

      {/* Footer Decoration */}
      <footer className="mt-16 text-center text-gray-400 text-xs tracking-widest pb-8 uppercase">
        © 2025 Lumina Beauty Collective — All Rights Reserved
      </footer>
    </div>
  );
};

export default App;
