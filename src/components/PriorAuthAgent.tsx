import React, { useState, useEffect, useRef } from 'react';
import { Shield, CheckCircle, Terminal, Network, X } from 'lucide-react';

interface PriorAuthAgentProps {
    onClose: () => void;
}

interface LogEntry {
    id: number;
    text: string;
    type: 'info' | 'success' | 'warning' | 'error';
    timestamp: string;
}

const PriorAuthAgent: React.FC<PriorAuthAgentProps> = ({ onClose }) => {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [status, setStatus] = useState<'IDLE' | 'ANALYZING' | 'NEGOTIATING' | 'APPROVED' | 'DENIED'>('IDLE');
    const [step, setStep] = useState(0);
    const [messages, setMessages] = useState<{ sender: 'agent' | 'payer', text: string }[]>([]);
    const logsEndRef = useRef<HTMLDivElement>(null);

    const addLog = (text: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`;

        setLogs(prev => [...prev, {
            id: Date.now(),
            text,
            type,
            timestamp: timeString
        }]);
    };

    useEffect(() => {
        if (logsEndRef.current) {
            logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    // Simulation Script
    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;

        const runStep = (currentStep: number) => {
            switch (currentStep) {
                case 0:
                    setStatus('ANALYZING');
                    addLog('Initializing Agent Runtime v4.2...');
                    timeout = setTimeout(() => setStep(1), 800);
                    break;
                case 1:
                    addLog('Secure connection established with EMR Gateway.', 'success');
                    timeout = setTimeout(() => setStep(2), 800);
                    break;
                case 2:
                    addLog('Reading Patient Context: Alice Freeman (DOB 04/12/1985)...');
                    timeout = setTimeout(() => setStep(3), 1200);
                    break;
                case 3:
                    addLog('Identified Order: MRI Lumbar Spine w/o Contrast (CPT 72148)');
                    timeout = setTimeout(() => setStep(4), 1000);
                    break;
                case 4:
                    setStatus('NEGOTIATING');
                    addLog('Connecting to Payer Portal (BlueCross BlueShield)...', 'warning');
                    timeout = setTimeout(() => setStep(5), 1500);
                    break;
                case 5:
                    addLog('Checking Policy #998-A (Spinal Imaging Guidelines)...');
                    setMessages(prev => [...prev, { sender: 'agent', text: "Requesting auth for CPT 72148. Dx: M54.5 (Low Back Pain)." }]);
                    timeout = setTimeout(() => setStep(6), 2000);
                    break;
                case 6:
                    setMessages(prev => [...prev, { sender: 'payer', text: "PENDING REVIEW. Does patient have history of conservative therapy > 6 weeks?" }]);
                    addLog('Received Payer Query: Evidence of conservative therapy required.', 'warning');
                    timeout = setTimeout(() => setStep(7), 2500);
                    break;
                case 7:
                    addLog('Scanning clinical notes for keywords: "PT", "Physical Therapy", "NSAIDs"...');
                    timeout = setTimeout(() => setStep(8), 1500);
                    break;
                case 8:
                    addLog('MATCH FOUND: Note dated 08/15/2023 - "Patient completed 8 weeks PT at Metro Rehab".', 'success');
                    timeout = setTimeout(() => setStep(9), 1000);
                    break;
                case 9:
                    setMessages(prev => [...prev, { sender: 'agent', text: "Yes. Attached: Clinical Note 08/15/23 confirming 8 weeks PT completion." }]);
                    addLog('Submitting supporting evidence (PDF payload)...');
                    timeout = setTimeout(() => setStep(10), 2000);
                    break;
                case 10:
                    setMessages(prev => [...prev, { sender: 'payer', text: "APPROVED. Auth #AUTH-2024-998877. Valid until 12/31/2025." }]);
                    setStatus('APPROVED');
                    addLog('Authorization GRANTED.', 'success');
                    addLog('Writing approval code securely to EMR...');
                    break;
            }
        };

        runStep(step);

        return () => clearTimeout(timeout);
    }, [step]);

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
            <div style={{
                width: '900px', height: '600px', backgroundColor: '#0f172a',
                borderRadius: '16px', border: '1px solid #334155',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                display: 'flex', flexDirection: 'column', overflow: 'hidden',
                fontFamily: '"JetBrains Mono", "Fira Code", monospace'
            }}>
                {/* Header */}
                <div style={{
                    padding: '1rem', borderBottom: '1px solid #334155',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    background: '#1e293b'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Shield size={20} color="#38bdf8" />
                        <span style={{ color: 'white', fontWeight: 600 }}>AutoAuth Agent</span>
                        <span style={{
                            fontSize: '0.7rem', padding: '0.1rem 0.5rem', borderRadius: '4px',
                            backgroundColor: status === 'APPROVED' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(56, 189, 248, 0.2)',
                            color: status === 'APPROVED' ? '#4ade80' : '#38bdf8'
                        }}>
                            {status}
                        </span>
                    </div>
                    <button onClick={onClose} style={{ color: '#94a3b8', background: 'none', border: 'none', cursor: 'pointer' }}>
                        <X size={20} />
                    </button>
                </div>

                {/* Main Config */}
                <div style={{ flex: 1, display: 'flex' }}>

                    {/* Left: Terminal Output */}
                    <div style={{ flex: 1.2, padding: '1rem', borderRight: '1px solid #334155', display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                            <Terminal size={14} /> SYSTEM LOG
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            {logs.map((log) => (
                                <div key={log.id} style={{
                                    fontSize: '0.8rem',
                                    color: log.type === 'error' ? '#ef4444' : log.type === 'success' ? '#4ade80' : log.type === 'warning' ? '#facc15' : '#e2e8f0',
                                    display: 'flex', gap: '0.5rem'
                                }}>
                                    <span style={{ color: '#475569' }}>[{log.timestamp}]</span>
                                    <span>{log.type === 'success' ? '✓ ' : log.type === 'warning' ? '⚠ ' : '> '}{log.text}</span>
                                </div>
                            ))}
                            <div ref={logsEndRef} />
                        </div>
                    </div>

                    {/* Right: Visualization & Chat */}
                    <div style={{ flex: 1, backgroundColor: '#0b1120', display: 'flex', flexDirection: 'column' }}>

                        {/* Status Grid */}
                        <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', borderBottom: '1px solid #1e293b' }}>
                            <div style={{ background: '#1e293b', padding: '0.75rem', borderRadius: '6px' }}>
                                <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '0.25rem' }}>SUCCESS PROBABILITY</div>
                                <div style={{ color: '#38bdf8', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                    {status === 'APPROVED' ? '100%' : '94.2%'}
                                </div>
                            </div>
                            <div style={{ background: '#1e293b', padding: '0.75rem', borderRadius: '6px' }}>
                                <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '0.25rem' }}>LATENCY</div>
                                <div style={{ color: '#a5b4fc', fontSize: '1.2rem', fontWeight: 'bold' }}>42ms</div>
                            </div>
                        </div>

                        {/* Payer Chat Simulation */}
                        <div style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.8rem' }}>
                                <Network size={14} /> PAYER CONNECTION (BCBS-API)
                            </div>

                            {messages.map((msg, i) => (
                                <div key={i} style={{
                                    alignSelf: msg.sender === 'agent' ? 'flex-end' : 'flex-start',
                                    backgroundColor: msg.sender === 'agent' ? '#0ea5e9' : '#334155',
                                    color: 'white',
                                    padding: '0.6rem 0.8rem',
                                    borderRadius: '8px',
                                    fontSize: '0.8rem',
                                    maxWidth: '90%',
                                    borderBottomRightRadius: msg.sender === 'agent' ? 0 : 8,
                                    borderBottomLeftRadius: msg.sender === 'payer' ? 0 : 8
                                }}>
                                    {msg.text}
                                </div>
                            ))}

                            {status === 'NEGOTIATING' && messages.length % 2 !== 0 && (
                                <div style={{ alignSelf: 'flex-start', color: '#64748b', fontSize: '0.7rem' }}>
                                    Payer bot typing...
                                </div>
                            )}
                        </div>

                    </div>
                </div>

                {/* Footer */}
                {status === 'APPROVED' && (
                    <div style={{
                        padding: '1rem', borderTop: '1px solid #334155',
                        backgroundColor: 'rgba(34, 197, 94, 0.1)',
                        color: '#4ade80', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                        fontWeight: 600
                    }}>
                        <CheckCircle size={20} />
                        Authorization successfully secured. Documents archived.
                    </div>
                )}
            </div>
        </div>
    );
};

export default PriorAuthAgent;
