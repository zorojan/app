import React from 'react';
import { TrendingUp, Users, Activity, Brain, ArrowUpRight, Zap } from 'lucide-react';

const Analytics: React.FC = () => {
    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Practice Intelligence</h1>
                <p className="text-muted">AI-powered insights and operational forecasting.</p>
            </header>

            {/* AI Insight Hero */}
            <div className="card glass" style={{
                marginBottom: '2rem',
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: 'white',
                border: 'none',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <Brain size={24} style={{ opacity: 0.9 }} />
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Smart Forecast</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-end' }}>
                        <div>
                            <div style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '0.25rem' }}>Projected Revenue (Nov)</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>$142,500</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#86efac' }}>
                                <TrendingUp size={16} />
                                +12.5% vs last month
                            </div>
                        </div>
                        <div style={{ paddingLeft: '2rem', borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
                            <div style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '0.25rem' }}>Efficiency Score</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>94/100</div>
                            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                                Top 5% of clinics
                            </div>
                        </div>
                    </div>
                </div>
                {/* Decoration */}
                <div style={{
                    position: 'absolute', right: '-20px', top: '-20px',
                    width: '300px', height: '300px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    filter: 'blur(40px)'
                }} />
            </div>

            <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
                {/* Revenue Chart Simulation */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontWeight: 600 }}>Monthly Revenue Trend</h3>
                        <Activity size={20} color="var(--text-muted)" />
                    </div>

                    <div style={{ height: '220px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                        <Bar height="40%" label="May" />
                        <Bar height="55%" label="Jun" />
                        <Bar height="45%" label="Jul" />
                        <Bar height="70%" label="Aug" />
                        <Bar height="65%" label="Sep" />
                        <Bar height="85%" label="Oct" active />
                        <Bar height="92%" label="Nov (Est)" type="forecast" />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem', gap: '1rem', fontSize: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <div style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '2px' }} /> Actual
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <div style={{ width: '8px', height: '8px', background: 'repeating-linear-gradient(45deg, #cbd5e1, #cbd5e1 2px, #fff 2px, #fff 4px)', borderRadius: '2px', border: '1px solid #cbd5e1' }} /> AI Forecast
                        </div>
                    </div>
                </div>

                {/* Operational Insights */}
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontWeight: 600 }}>Operational Anomalies</h3>
                        <Zap size={20} color="#f59e0b" />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <InsightItem
                            text="Coding time increased by 15% for Dr. Smith's notes."
                            severity="warning"
                        />
                        <InsightItem
                            text="High denial rate (12%) detected for Payor: Medicare A."
                            severity="critical"
                        />
                        <InsightItem
                            text="Patient check-in throughput is optimal (2.4 min avg)."
                            severity="success"
                        />
                    </div>

                    <div style={{ marginTop: '2rem' }}>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>Top Procedures (CPT)</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <ProgressBar label="99213 - Office Visit (Low)" percent={45} color="var(--primary)" />
                            <ProgressBar label="99214 - Office Visit (Mod)" percent={30} color="#8b5cf6" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid-cols-3">
                <MetricCard
                    title="Avg. Encounter Time"
                    value="14.2 min"
                    trend="-2% vs avg"
                    icon={<Activity size={20} color="var(--primary)" />}
                />
                <MetricCard
                    title="First Pass Acceptance"
                    value="98.5%"
                    trend="+1.2%"
                    icon={<Brain size={20} color="#10b981" />}
                />
                <MetricCard
                    title="Patients / Day"
                    value="24"
                    trend="Steady"
                    icon={<Users size={20} color="#f59e0b" />}
                />
            </div>
        </div>
    );
};

const Bar = ({ height, label, active, type }: any) => {
    const isForecast = type === 'forecast';
    const bg = isForecast
        ? 'repeating-linear-gradient(45deg, #cbd5e1, #cbd5e1 5px, #f1f5f9 5px, #f1f5f9 10px)'
        : (active ? 'var(--primary)' : '#e2e8f0');

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', height: '100%' }}>
            <div style={{
                width: '100%',
                height: height,
                background: bg,
                borderRadius: '4px 4px 0 0',
                transition: 'height 1s ease',
                border: isForecast ? '1px dashed #94a3b8' : 'none'
            }}></div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</span>
        </div>
    );
};

const InsightItem = ({ text, severity }: any) => {
    const colors: any = { warning: '#f59e0b', critical: '#ef4444', success: '#10b981' };
    const bgs: any = { warning: '#fffbeb', critical: '#fef2f2', success: '#f0fdf4' };

    return (
        <div style={{
            padding: '0.75rem',
            background: bgs[severity],
            borderLeft: `4px solid ${colors[severity]}`,
            borderRadius: '4px',
            fontSize: '0.9rem',
            color: 'var(--text-main)'
        }}>
            {text}
        </div>
    );
};

const ProgressBar = ({ label, percent, color }: any) => (
    <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
            <span>{label}</span>
            <span style={{ fontWeight: 600 }}>{percent}%</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${percent}%`, height: '100%', background: color, borderRadius: '4px' }} />
        </div>
    </div>
);

const MetricCard = ({ title, value, trend, icon }: any) => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <p className="text-muted" style={{ fontSize: '0.875rem' }}>{title}</p>
            <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--bg-body)' }}>
                {icon}
            </div>
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{value}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <ArrowUpRight size={14} color="var(--success)" />
            <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>
                {trend}
            </span>
        </div>
    </div>
);

export default Analytics;
