import React, { useState } from 'react';
import { Tag, CheckCircle } from 'lucide-react';

// Mock Data
const MOCK_QUEUE = [
    { id: 1, patient: 'Alice Freeman', visitDate: '2023-10-24', diagnosis: 'Acute Bronchitis', status: 'Pending' },
    { id: 2, patient: 'Marcus Chen', visitDate: '2023-10-24', diagnosis: 'Hypertension', status: 'Pending' },
    { id: 3, patient: 'Sarah Jones', visitDate: '2023-10-23', diagnosis: 'Diabetes T2', status: 'Review' },
];

const CodingQueue: React.FC = () => {
    const [selectedCase, setSelectedCase] = useState<any>(null);

    if (selectedCase) {
        return (
            <CodingDetail
                data={selectedCase}
                onBack={() => setSelectedCase(null)}
            />
        );
    }

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Coding Queue</h1>
                <p className="text-muted">Review and approve AI-suggested codes.</p>
            </header>

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>Patient</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Primary DX</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_QUEUE.map((item) => (
                            <tr key={item.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{item.patient}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{item.visitDate}</td>
                                <td style={{ padding: '1rem' }}>{item.diagnosis}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span className={`badge ${item.status === 'Pending' ? 'badge-warning' : 'badge-danger'}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button
                                        className="btn-secondary"
                                        style={{ fontSize: '0.875rem', padding: '0.4rem 0.8rem' }}
                                        onClick={() => setSelectedCase(item)}
                                    >
                                        Review
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const CodingDetail = ({ data, onBack }: { data: any, onBack: () => void }) => {
    return (
        <div className="animate-fade-in">
            <button onClick={onBack} style={{ marginBottom: '1rem', background: 'transparent', color: 'var(--primary)', fontWeight: 600 }}>
                ← Back to Queue
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Coding Review: {data.patient}</h1>
                    <p className="text-muted">DOS: {data.visitDate}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-secondary">Reject</button>
                    <button className="btn-primary">Approve Codes</button>
                </div>
            </div>

            <div className="grid-cols-2">
                <div className="card">
                    <h3 style={{ fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Clinical Documentation</h3>
                    <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
                        <strong>Subjective:</strong> Patient presents with productive cough for 5 days. Reports green sputum. Low grade fever.<br /><br />
                        <strong>Objective:</strong> Audit shows rhonchi in lower lobes. O2 sat 97%.<br /><br />
                        <strong>Assessment:</strong> Acute Bronchitis.<br /><br />
                        <strong>Plan:</strong> Prescribed Azithromycin, rest, fluids.
                    </p>
                </div>

                <div className="card glass" style={{ border: '2px solid var(--primary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                        <h3 style={{ fontWeight: 600, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Tag size={18} />
                            AI Suggestions
                        </h3>
                        <span className="badge badge-success">High Confidence (94%)</span>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>ICD-10-CM Codes</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <CodeItem code="J20.8" desc="Acute bronchitis due to other specified organisms" />
                            <CodeItem code="R05.0" desc="Acute cough" />
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>CPT Codes</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <CodeItem code="99213" desc="Office/outpatient visit, est pt, 20-29 mins" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CodeItem = ({ code, desc }: { code: string, desc: string }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem',
        background: '#f8fafc',
        borderRadius: '8px',
        border: '1px solid var(--border-light)'
    }}>
        <div>
            <span style={{ fontWeight: 'bold', marginRight: '0.5rem', color: 'var(--primary)' }}>{code}</span>
            <span style={{ fontSize: '0.9rem' }}>{desc}</span>
        </div>
        <CheckCircle size={16} color="var(--success)" />
    </div>
);

export default CodingQueue;
