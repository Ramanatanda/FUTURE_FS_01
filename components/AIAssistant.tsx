import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, MessageSquare, Bot, User, Trash2, ArrowRight } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      content: "Hello! I'm the AI Twin of Robenus. I'm fully trained on his certifications, full-stack technologies, and creative ideas. Feel free to ask me anything about his credentials, mobile developer studies, or how he can help you build the future!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const starters = [
    { text: "What is your Vibe Coding certificate?", id: "vibe-code" },
    { text: "Show me your full core tech stack", id: "tech-stack" },
    { text: "Are you open to remote opportunities?", id: "remote-job" },
  ];

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    try {
      // Structure chat log mapping to client messages for Gemini standard
      const chatHistory = [...messages, userMsg].map((m) => ({
        sender: m.sender,
        content: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: chatHistory }),
      });

      if (!res.ok) {
        throw new Error('API communication error.');
      }

      const data = await res.json();

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: 'reply-' + Date.now(),
          sender: 'assistant',
          content: data.reply || 'I received your request but was unable to process it. Let us retry.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: 'err-' + Date.now(),
          sender: 'assistant',
          content: "Oops! I ran into an error trying to connect to my brain. Please make sure the GEMINI_API_KEY is configured in your Settings > Secrets panel, or contact Robenus directly!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        content: "Memory cleared! I am ready to study some new questions. What would you like to chat about?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <section
      id="ai-assistant"
      className="py-24 bg-blue-100/25 dark:bg-[#150f0d] text-gray-900 dark:text-amber-50/90 transition-colors duration-300 relative border-b border-gray-200/50 dark:border-[#211613] px-6"
    >
      <div className="absolute inset-0 bg-linear-to-b from-blue-200/10 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header Block alignment */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#5e503f] dark:text-amber-200/80 bg-white/70 dark:bg-[#1f1512] px-3.5 py-1.5 rounded-full border border-gray-400/20 dark:border-amber-900/10 uppercase">
            ACTIVE PORTFOLIO CO-PILOT
          </span>
          <h2 
            id="ai-assistant-header"
            className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight mt-4 text-gray-950 dark:text-white"
          >
            Chat with Robenus' AI Twin
          </h2>
          <p className="mt-4 text-[#5e503f] dark:text-gray-400 text-sm">
            Powered by Gemini and robust server-side algorithms, my automated assistant is online 24/7. Ask questions about certificates, projects, or work history.
          </p>
        </div>

        {/* Dynamic Chat Hub */}
        <div 
          id="assistant-chat-hub" 
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/80 dark:bg-[#110907]/90 rounded-3xl border border-gray-300/60 dark:border-[#2a1e1b] overflow-hidden shadow-xl"
        >
          {/* Left panel: Quick starter coordinates (4 cols) */}
          <div className="lg:col-span-4 p-6 sm:p-8 bg-gray-50/70 dark:bg-[#170e0b]/50 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-[#2a1e1b] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Sparkles className="text-purple-600 dark:text-purple-400" size={18} />
                <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-gray-900 dark:text-white">
                  Quick Starter Blocks
                </h3>
              </div>
              <p className="text-xs text-[#5e503f]/90 dark:text-gray-400 leading-relaxed">
                Click any starter topic block below to instantly formulate and transmit a prompt about Robenus' professional background to his AI companion model:
              </p>

              <div className="space-y-2.5 pt-2">
                {starters.map((s) => (
                  <button
                    id={`starter-${s.id}`}
                    key={s.id}
                    onClick={() => handleSendMessage(s.text)}
                    className="w-full text-left p-3.5 rounded-xl border border-gray-200 hover:border-purple-500/30 bg-white hover:bg-purple-50/30 dark:border-[#2a1e1b] dark:bg-[#1c1210] dark:hover:bg-[#251714] text-xs font-medium text-[#4e3f30] dark:text-amber-100/90 transition-all active:scale-[0.99] flex items-center justify-between group cursor-pointer"
                  >
                    <span>{s.text}</span>
                    <ArrowRight size={12} className="text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-gray-200 dark:border-[#221714] mt-6 lg:mt-0 flex items-center justify-between text-[11px] font-mono text-gray-400 dark:text-amber-200/40">
              <span className="flex items-center gap-1.5">
                <Bot size={13} className="text-purple-500" />
                SYSTEM LIVE: GEMINI 3.5
              </span>
              <button
                id="btn-clear-chat"
                onClick={clearChat}
                className="flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer text-[10px]"
                title="Reset conversation flow"
              >
                <Trash2 size={12} />
                RESET CHAT
              </button>
            </div>
          </div>

          {/* Right panel: Chat messages window and input (8 cols) */}
          <div className="lg:col-span-8 flex flex-col h-[520px] bg-white dark:bg-[#110907]">
            {/* Scrollable messages zone */}
            <div ref={chatContainerRef} className="flex-1 p-6 overflow-y-auto space-y-4">
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`flex gap-3 max-w-[85%] ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${
                        m.sender === 'user'
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-gray-100 dark:bg-[#1f1513] border-gray-200 dark:border-[#2d1e1a] text-purple-600 dark:text-purple-400'
                      }`}>
                        {m.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                      </div>

                      {/* Content block */}
                      <div className="space-y-1">
                        <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          m.sender === 'user'
                            ? 'bg-purple-600 text-white rounded-tr-none'
                            : 'bg-gray-50 dark:bg-[#1f1513] text-[#2b2d42] dark:text-amber-50 rounded-tl-none border border-gray-100 dark:border-[#2d1e1a]'
                        }`}>
                          {m.content.split('\n').map((line, idx) => (
                            <p key={idx} className={idx > 0 ? 'mt-1.5' : ''}>
                              {line}
                            </p>
                          ))}
                        </div>
                        <span className="block text-[9px] font-mono text-gray-400 text-right pr-1">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator bubble */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-[#1f1513] border border-gray-200 dark:border-[#2d1e1a] text-purple-600 dark:text-purple-450 flex items-center justify-center">
                      <Bot size={14} />
                    </div>
                    <div className="bg-gray-50 dark:bg-[#1f1513] border border-gray-100 dark:border-[#2d1e1a] p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form Footer space */}
            <div className="p-4 border-t border-gray-200 dark:border-[#221714] bg-gray-50/50 dark:bg-[#18110f]/40 flex items-center gap-2">
              <input
                id="input-assistant-chat"
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputVal)}
                placeholder="Ask Robenus AI Twin something..."
                className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-[#1f1513] border border-gray-300 dark:border-[#2f211d] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-purple-400"
              />
              <button
                id="btn-assistant-chat-send"
                onClick={() => handleSendMessage(inputVal)}
                disabled={!inputVal.trim()}
                className="p-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
