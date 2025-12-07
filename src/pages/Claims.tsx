import React, { useState } from 'react';
import { DollarSign, AlertCircle, CheckCircle, Clock, ChevronRight, ShieldCheck } from 'lucide-react';
import PriorAuthAgent from '../components/PriorAuthAgent';

const MOCK_CLAIMS = [
    { id: "CLM-2024-001", date: "2023-10-25", patient: "Alice Freeman", payer: "BlueCross", amount: 1250.00, status: "Pending", reason: null },
    { id: "CLM-2024-002", date: "2023-10-24", patient: "Marcus Chen", payer: "Aetna", amount: 450.00, status: "Paid", reason: null },
    { id: "CLM-2024-003", date: "2023-10-23", patient: "Sarah Jones", payer: "Medicare", amount: 3200.00, status: "Denied", reason: "Subscriber Not Found" },
    { id: "CLM-2024-004", date: "2023-10-22", patient: "Robert Taylor", payer: "United", amount: 150.00, status: "Paid", reason: null },
    { id: "CLM-2024-005", date: "2023-10-21", patient: "Emily Wilson", payer: "BlueCross", amount: 850.00, status: "Pending", reason: null },
];

const Claims: React.FC = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [showAgent, setShowAgent] = useState(false);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Paid': return <CheckCircle size={16} color="var(--success)" />;
            case 'Denied': return <AlertCircle size={16} color="var(--danger)" />;
            default: return <Clock size={16} color="var(--warning)" />;
        }
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Claims & Billing</h1>
                    <p className="text-muted">Revenue cycle management and payer status.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className="btn-secondary"
                        onClick={() => setShowAgent(true)}
                        style={{ border: '1px solid var(--primary)', color: 'var(--primary)' }}
                    >
                        <ShieldCheck size={18} />
                        Auto-Auth Agent
                    </button>
                    <button className="btn-primary">
                        + New Claim
                    </button>
                </div>
            </header>

            <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(2, 132, 199, 0.1)', color: 'var(--primary)', borderRadius: '8px' }}>
                            <Clock size={20} />
                        </div>
                        <div className="text-muted" style={{ fontWeight: 500 }}>Pending Claims</div>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>$4,250.00</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>12 claims awaiting action</div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', borderRadius: '8px' }}>
                            <DollarSign size={20} />
                        </div>
                        <div className="text-muted" style={{ fontWeight: 500 }}>Paid MTD</div>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>$128,450.00</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--success)' }}>+12% vs last month</div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: '8px' }}>
                            <AlertCircle size={20} />
                        </div>
                        <div className="text-muted" style={{ fontWeight: 500 }}>Denied (Action Req)</div>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>$3,200.00</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--danger)' }}>2 claims need review</div>
                </div>
            </div>

            <div className="card">
                <div style={{ borderBottom: '1px solid var(--border-light)', padding: '0 1rem', display: 'flex', gap: '2rem', marginBottom: '1rem' }}>
                    {['all', 'pending', 'paid', 'denied'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '1rem 0',
                                background: 'none',
                                border: 'none',
                                borderBottom: activeTab === tab ? '2px solid var(--primary)' : '2px solid transparent',
                                color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: 500,
                                textTransform: 'capitalize',
                                cursor: 'pointer'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            <th style={{ padding: '1rem' }}>Claim ID</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Patient</th>
                            <th style={{ padding: '1rem' }}>Payer</th>
                            <th style={{ padding: '1rem' }}>Amount</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_CLAIMS
                            .filter(c => activeTab === 'all' || c.status.toLowerCase() === activeTab)
                            .map((claim) => (
                                <tr key={claim.id} style={{ borderBottom: '1px solid var(--border-light)' }} className="hover-row">
                                    <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{claim.id}</td>
                                    <td style={{ padding: '1rem' }}>{claim.date}</td>
                                    <td style={{ padding: '1rem' }}>{claim.patient}</td>
                                    <td style={{ padding: '1rem' }}>{claim.payer}</td>
                                    <td style={{ padding: '1rem' }}>${claim.amount.toLocaleString()}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            {getStatusIcon(claim.status)}
                                            <span className={`badge ${claim.status === 'Paid' ? 'badge-success' :
                                                claim.status === 'Denied' ? 'badge-danger' : 'badge-warning'
                                                }`}>
                                                {claim.status}
                                            </span>
                                        </div>
                                        {claim.reason && (
                                            <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '0.25rem' }}>
                                                {claim.reason}
                                            </div>
                                        )}
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <button style={{ background: 'none', color: 'var(--text-muted)' }}>
                                            <ChevronRight size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>

            {showAgent && <PriorAuthAgent onClose={() => setShowAgent(false)} />}
        </div>
    );
};

export default Claims;
