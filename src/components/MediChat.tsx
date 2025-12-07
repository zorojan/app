import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, TrendingUp, FileText } from 'lucide-react';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    type?: 'text' | 'chart' | 'card';
    data?: any;
}

const MediChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'Hello Dr. Smith. I am reviewing the current patient context. How can I assist you?',
            type: 'text'
        }
    ]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // AI Simulation Logic
        setTimeout(() => {
            let response: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: "I'm not sure about that.", type: 'text' };

            const lowerInput = userMsg.content.toLowerCase();

            if (lowerInput.includes('summarize') || lowerInput.includes('summary')) {
                response = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: "Here is a summary of Alice Freeman's recent clinical history:",
                    type: 'card',
                    data: {
                        title: "Patient Summary: Alice Freeman",
                        points: [
                            "Chronic condition: Hypertension (controlled)",
                            "Last Visit: Oct 24, 2023 for Acute Bronchitis",
                            "Current Meds: Lisinopril 10mg, Azithromycin"
                        ]
                    }
                };
            } else if (lowerInput.includes('trend') || lowerInput.includes('bp') || lowerInput.includes('blood pressure')) {
                response = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: "Visualizing Blood Pressure trends for the last 6 months:",
                    type: 'chart',
                    data: { label: 'BP Systolic', values: [135, 132, 128, 122, 120, 118] }
                };
            } else if (lowerInput.includes('code') || lowerInput.includes('cpt')) {
                response = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: "Based on the recent notes, here are the suggested codes:",
                    type: 'card',
                    data: {
                        title: "Recommended Coding",
                        points: ["J20.8 - Acute Bronchitis", "99213 - Office Visit (Low/Mod)"]
                    }
                }
            } else {
                response.content = "I understand. I've updated the context. Is there anything specific regarding the patient's vitals or history you'd like to check?";
            }

            setMessages(prev => [...prev, response]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '30px',
                    background: 'linear-gradient(135deg, #0284c7, #0f766e)',
                    color: 'white',
                    boxShadow: '0 10px 25px -5px rgba(2, 132, 199, 0.5)',
                    border: 'none',
                    display: isOpen ? 'none' : 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 50,
                    transition: 'transform 0.2s'
                }}
                className="animate-fade-in hover-scale"
            >
                <Sparkles size={28} />
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '380px',
                    height: '600px',
                    background: 'white',
                    borderRadius: '16px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    zIndex: 51,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    border: '1px solid var(--border-light)'
                }} className="animate-fade-in">
                    {/* Header */}
                    <div style={{
                        padding: '1rem',
                        background: 'linear-gradient(to right, #f8fafc, #fff)',
                        borderBottom: '1px solid var(--border-light)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Sparkles size={18} color="white" />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 600, fontSize: '0.9rem' }}>MediChat Copilot</h3>
                                <p style={{ fontSize: '0.75rem', color: 'var(--success)' }}>● Online & Aware</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'none', color: '#94a3b8' }}>
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f8fafc' }}>
                        {messages.map((msg) => (
                            <div key={msg.id} style={{
                                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                maxWidth: '85%'
                            }}>
                                <div style={{
                                    padding: '0.75rem 1rem',
                                    borderRadius: '12px',
                                    background: msg.role === 'user' ? 'var(--primary)' : 'white',
                                    color: msg.role === 'user' ? 'white' : 'var(--text-main)',
                                    borderTopRightRadius: msg.role === 'user' ? '2px' : '12px',
                                    borderTopLeftRadius: msg.role === 'assistant' ? '2px' : '12px',
                                    boxShadow: msg.role === 'assistant' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.5'
                                }}>
                                    {msg.content}
                                </div>

                                {/* Rich Content Renderers */}
                                {msg.type === 'card' && msg.data && (
                                    <div style={{ marginTop: '0.5rem', background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-light)', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem' }}>
                                            <FileText size={16} />
                                            {msg.data.title}
                                        </div>
                                        <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                                            {msg.data.points.map((p: string, idx: number) => (
                                                <li key={idx} style={{ marginBottom: '0.25rem' }}>{p}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {msg.type === 'chart' && msg.data && (
                                    <div style={{ marginTop: '0.5rem', background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-light)', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem' }}>
                                            <TrendingUp size={16} />
                                            {msg.data.label}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '60px' }}>
                                            {msg.data.values.map((v: number, i: number) => (
                                                <div key={i} style={{
                                                    flex: 1,
                                                    background: '#cbd5e1',
                                                    height: `${(v / 150) * 100}%`,
                                                    borderRadius: '2px'
                                                }} title={v.toString()} />
                                            ))}
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.5rem' }}>
                                            <span>6m ago</span>
                                            <span>Today</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', background: 'white', padding: '0.5rem 1rem', borderRadius: '12px', fontSize: '0.8rem', color: '#94a3b8' }}>
                                thinking...
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div style={{ padding: '1rem', background: 'white', borderTop: '1px solid var(--border-light)' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            background: '#f1f5f9',
                            borderRadius: '24px',
                            padding: '0.5rem 1rem',
                            gap: '0.5rem'
                        }}>
                            <input
                                style={{ background: 'transparent', border: 'none', flex: 1, outline: 'none', fontSize: '0.9rem' }}
                                placeholder="Ask about patient history..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button
                                onClick={handleSend}
                                style={{
                                    background: input.trim() ? 'var(--primary)' : 'transparent',
                                    color: input.trim() ? 'white' : '#94a3b8',
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}
                                disabled={!input.trim()}
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default MediChat;
