import React from 'react';
import { Shield, Database } from 'lucide-react';

const Settings: React.FC = () => {
    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Settings</h1>
                <p className="text-muted">Manage system configuration and user roles.</p>
            </header>

            <div className="grid-cols-2">
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(2, 132, 199, 0.1)', borderRadius: '8px' }}>
                            <Shield size={20} color="var(--primary)" />
                        </div>
                        <h3 style={{ fontWeight: 600 }}>Security & Compliance</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <SettingToggle label="HIPAA Audit Logging" checked={true} />
                        <SettingToggle label="Two-Factor Authentication" checked={true} />
                        <SettingToggle label="Session Timeout (15m)" checked={false} />
                    </div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(2, 132, 199, 0.1)', borderRadius: '8px' }}>
                            <Database size={20} color="var(--primary)" />
                        </div>
                        <h3 style={{ fontWeight: 600 }}>Integrations</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <SettingToggle label="EMR Sync (Epic/Cerner)" checked={true} />
                        <SettingToggle label="Billing Clearinghouse" checked={false} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const SettingToggle = ({ label, checked }: { label: string, checked: boolean }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: 'var(--text-main)' }}>{label}</span>
        <div style={{
            width: '40px',
            height: '24px',
            background: checked ? 'var(--primary)' : 'var(--border-light)',
            borderRadius: '24px',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background 0.2s'
        }}>
            <div style={{
                width: '18px',
                height: '18px',
                background: 'white',
                borderRadius: '50%',
                position: 'absolute',
                top: '3px',
                left: checked ? '19px' : '3px',
                transition: 'left 0.2s'
            }} />
        </div>
    </div>
);

export default Settings;
