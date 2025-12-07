import React, { useState } from 'react';
import { Mic, Sparkles, Save, Check } from 'lucide-react';

const ClinicianNotes: React.FC = () => {
    const [input, setInput] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedNote, setGeneratedNote] = useState('');
    const [saved, setSaved] = useState(false);

    const handleGenerate = () => {
        if (!input) return;
        setIsGenerating(true);
        setSaved(false);

        // Simulate AI Latency
        setTimeout(() => {
            const mockNote = `
SUBJECTIVE:
Patient presents with ${input}. 
Patient reports onset 3 days ago. Severity rated 6/10.

OBJECTIVE:
Vitals: BP 120/80, HR 72, Temp 98.6F.
General: Well-developed, well-nourished.
Lungs: Clear to auscultation bilaterally.

ASSESSMENT:
likely acute viral upper respiratory infection vs allergic rhinitis.

PLAN:
1. Supportive care (hydration, rest).
2. OTC analgesics as needed.
3. Follow up if symptoms worsen.
      `.trim();
            setGeneratedNote(mockNote);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="animate-fade-in" style={{ height: 'calc(100vh - 4rem)', display: 'flex', flexDirection: 'column' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Clinician Workspace</h1>
                    <p className="text-muted">Dictate or type raw notes to generate structured documentation.</p>
                </div>
                {generatedNote && (
                    <button
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: saved ? 'var(--success)' : undefined }}
                        onClick={() => setSaved(true)}
                    >
                        {saved ? <Check size={18} /> : <Save size={18} />}
                        {saved ? 'Saved to EMR' : 'Sign & Save'}
                    </button>
                )}
            </header>

            <div className="grid-cols-2" style={{ flex: 1, gap: '2rem' }}>
                {/* Input Section */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontWeight: 600 }}>Raw Input</h3>
                        <button className="btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>
                            <Mic size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                            Dictate
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', overflowX: 'auto', paddingBottom: '4px' }}>
                        {['Normal Exam', 'Flu Symptoms', 'Back Pain', 'Follow Up'].map(t => (
                            <button
                                key={t}
                                onClick={() => setInput(prev => prev + (prev ? '\n' : '') + `Patient presenting for ${t.toLowerCase()}...`)}
                                style={{
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '16px',
                                    border: '1px solid var(--border-light)',
                                    background: 'var(--bg-body)',
                                    fontSize: '0.75rem',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                + {t}
                            </button>
                        ))}
                    </div>
                    <textarea
                        style={{ flex: 1, resize: 'none', marginBottom: '1rem' }}
                        placeholder="e.g. Patient complaining of sore throat, fever, and fatigue for 3 days..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button
                        className="btn-primary"
                        onClick={handleGenerate}
                        disabled={isGenerating || !input}
                        style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
                    >
                        {isGenerating ? (
                            <>Generating...</>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Generate Structured Note
                            </>
                        )}
                    </button>
                </div>

                {/* Output Section */}
                <div className="card glass" style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
                    <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Structured Output (SOAP)</h3>
                    {generatedNote ? (
                        <textarea
                            style={{
                                flex: 1,
                                resize: 'none',
                                border: 'none',
                                background: 'transparent',
                                fontFamily: 'monospace',
                                fontSize: '0.9rem',
                                lineHeight: '1.6'
                            }}
                            value={generatedNote}
                            onChange={(e) => setGeneratedNote(e.target.value)}
                        />
                    ) : (
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '2px dashed var(--border-light)', borderRadius: '8px' }}>
                            <p>AI Generation pending...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ClinicianNotes;
