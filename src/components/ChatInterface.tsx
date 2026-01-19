import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Bot, User } from 'lucide-react';
import { sendMessage, getHistory, type ChatLog } from '../api/chat';
import clsx from 'clsx';

export const ChatInterface: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [messages, setMessages] = useState<ChatLog[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const isRtl = i18n.dir() === 'rtl';

    useEffect(() => {
        loadHistory();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const loadHistory = async () => {
        try {
            // For now, handling auth error gracefully or ignoring if no token
            const history = await getHistory();
            setMessages(history);
        } catch (error) {
            console.error('Failed to load history', error);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: ChatLog = {
            id: Date.now().toString(),
            message: input,
            role: 'user',
            createdAt: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const response = await sendMessage(userMsg.message);
            setMessages((prev) => [...prev, response]);
        } catch (error) {
            console.error('Failed to send message', error);
            // Optional: Add error message to chat
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full w-full relative">
            {/* Background Mesh */}
            <div className="absolute inset-0 bg-mesh-gradient opacity-40 pointer-events-none"></div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto w-full relative z-10 scroll-smooth">
                <div className="max-w-4xl mx-auto flex flex-col w-full pb-32"> {/* Increased bottom padding for floating input */}

                    {messages.length === 0 && !loading && (
                        <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fade-in-up">
                            <div className="mb-8 relative">
                                <div className="absolute inset-0 bg-amber-500 blur-[40px] opacity-20 rounded-full"></div>
                                <div className="relative w-24 h-24 bg-gradient-to-br from-navy-800 to-navy-950 rounded-3xl border border-white/10 shadow-2xl flex items-center justify-center transform rotate-3">
                                    <Bot size={48} className="text-amber-500 drop-shadow-glow" />
                                </div>
                            </div>
                            <h3 className="text-4xl font-bold mb-4 text-white tracking-tight">Legal Intelligence <span className="text-gradient-gold">Redefined</span>.</h3>
                            <p className="max-w-xl text-slate-400 text-lg font-light leading-relaxed mb-10">
                                {t('onboarding_welcome_desc', 'Experience the power of precise legal assistance. Query UAE Labor Laws, Corporate Regulations, and specialized Compliance matters.')}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                                {[
                                    "Explain UAE overtime calculations",
                                    "What are the requirements for a Golden Visa?",
                                    "Draft a non-disclosure agreement clause",
                                    "Rights of employees during probation"
                                ].map((suggestion, idx) => (
                                    <button key={idx} onClick={() => setInput(suggestion)} className="text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-amber-500/30 transition-all duration-300 group">
                                        <span className="text-sm text-slate-300 group-hover:text-amber-100 transition-colors">{suggestion}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={clsx(
                                "w-full py-8 px-4 md:px-8 border-b border-white/5 hover:bg-white/5 transition-colors duration-500",
                                msg.role === 'assistant' ? "bg-navy-900/30" : "bg-transparent"
                            )}
                        >
                            <div className="max-w-3xl mx-auto flex gap-6 md:gap-8">
                                <div className={clsx(
                                    "w-10 h-10 rounded-xl shrink-0 flex items-center justify-center shadow-lg border border-white/10",
                                    msg.role === 'user' ? "bg-slate-700" : "bg-gradient-to-br from-navy-800 to-navy-900 relative overflow-hidden"
                                )}>
                                    {msg.role === 'user' ?
                                        <User size={20} className="text-slate-200" /> :
                                        <><div className="absolute inset-0 bg-amber-500/10"></div><Bot size={20} className="text-amber-500 relative z-10" /></>
                                    }
                                </div>

                                <div className="relative flex-1 overflow-hidden">
                                    <div className="font-semibold text-sm mb-2 text-slate-400 uppercase tracking-wider">
                                        {msg.role === 'user' ? 'You' : 'Legal Assistant'}
                                    </div>
                                    <div className="prose prose-invert prose-lg max-w-none text-slate-200 leading-relaxed font-light">
                                        {msg.message}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="w-full py-8 px-4 md:px-8 bg-navy-900/30 border-b border-white/5">
                            <div className="max-w-3xl mx-auto flex gap-6 md:gap-8">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 shrink-0 flex items-center justify-center">
                                    <Bot size={20} className="text-amber-500" />
                                </div>
                                <div className="flex items-center h-10">
                                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-75 mx-1"></span>
                                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-150"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Floating Input Area */}
            <div className="absolute bottom-6 left-0 right-0 z-20 px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="relative group">
                        {/* Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 to-blue-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-1000 group-focus-within:opacity-100"></div>

                        <form onSubmit={handleSend} className="relative flex items-end w-full p-2 glass-input rounded-2xl shadow-2xl">
                            <button type="button" className="p-3 text-slate-400 hover:text-amber-400 transition-colors">
                                <Paperclip size={20} />
                            </button>

                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend(e);
                                    }
                                }}
                                placeholder={t('type_message', 'Ask anything complex...')}
                                className="flex-1 max-h-[200px] bg-transparent border-none focus:ring-0 text-slate-100 placeholder-slate-500 px-2 py-3 outline-none resize-none font-light text-base custom-scrollbar"
                                dir="auto"
                                rows={1}
                                style={{ minHeight: '48px' }}
                            />

                            <button
                                type="submit"
                                disabled={loading || !input.trim()}
                                className="p-3 m-1 bg-amber-600/90 hover:bg-amber-500 text-white rounded-xl disabled:opacity-50 disabled:bg-slate-700 transition-all shadow-lg hover:shadow-amber-500/25"
                            >
                                <Send size={18} className={clsx(isRtl && "transform rotate-180")} />
                            </button>
                        </form>
                    </div>

                    <div className="text-center mt-3">
                        <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">
                            AI-Generated Legal Information • Verify Important Details
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
};
