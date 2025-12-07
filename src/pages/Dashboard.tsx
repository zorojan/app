import React from 'react';
import { Users, FileCheck, AlertCircle, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Overview</h1>
                <p className="text-muted">Welcome back, Clinic Manager.</p>
            </header>

            <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
                <StatCard
                    icon={<FileCheck size={24} color="var(--primary)" />}
                    label="Notes Processed"
                    value="1,248"
                    trend="+12% from last month"
                    trendColor="var(--success)"
                />
                <StatCard
                    icon={<AlertCircle size={24} color="var(--warning)" />}
                    label="Pending Review"
                    value="34"
                    trend="5 urgent"
                    trendColor="var(--warning)"
                />
                <StatCard
                    icon={<TrendingUp size={24} color="var(--success)" />}
                    label="Coding Accuracy"
                    value="98.2%"
                    trend="+0.5%"
                    trendColor="var(--success)"
                />
            </div>

            <div className="card glass">
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Recent Activity</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem',
                            borderBottom: i < 3 ? '1px solid var(--border-light)' : 'none'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '40px', height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--bg-body)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <Users size={20} color="var(--text-muted)" />
                                </div>
                                <div>
                                    <p style={{ fontWeight: 500 }}>Patient Visit #492{i}</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Dr. Smith • General Checkup</p>
                                </div>
                            </div>
                            <span className="badge badge-success">Processed</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, trend, trendColor }: any) => (
    <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
            <div style={{
                padding: '0.75rem',
                borderRadius: '12px',
                background: 'rgba(2, 132, 199, 0.1)'
            }}>
                {icon}
            </div>
            {trend && (
                <span style={{ fontSize: '0.875rem', color: trendColor, fontWeight: 500 }}>
                    {trend}
                </span>
            )}
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
            {value}
        </div>
        <div className="text-muted" style={{ fontSize: '0.875rem' }}>
            {label}
        </div>
    </div>
);

export default Dashboard;
