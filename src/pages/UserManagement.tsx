import React from 'react';
import { Shield, UserPlus, MoreVertical, Lock } from 'lucide-react';

const MOCK_USERS = [
    { id: 1, name: "Dr. Sarah Smith", role: "Clinician", email: "s.smith@medicode.ai", status: "Active", risk: "Low", lastAccess: "2 mins ago" },
    { id: 2, name: "James Wilson", role: "Medical Coder", email: "j.wilson@medicode.ai", status: "Active", risk: "Low", lastAccess: "1 hour ago" },
    { id: 3, name: "Admin Sys", role: "Administrator", email: "admin@medicode.ai", status: "Active", risk: "Low", lastAccess: "Just now" },
    { id: 4, name: "Temp Auditor", role: "Auditor", email: "audit.tmp@ext.com", status: "Inactive", risk: "Medium", lastAccess: "5 days ago" },
];

const UserManagement: React.FC = () => {
    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Team & Access Control</h1>
                    <p className="text-muted">Manage roles, permissions, and security policies.</p>
                </div>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <UserPlus size={18} />
                    Invite Member
                </button>
            </header>

            {/* AI Security Insight */}
            <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--primary)', background: 'linear-gradient(to right, rgba(2, 132, 199, 0.05), transparent)' }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '1rem' }}>
                    <div style={{ padding: '0.5rem', background: 'var(--bg-body)', borderRadius: '8px' }}>
                        <Shield size={24} color="var(--primary)" />
                    </div>
                    <div>
                        <h3 style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '0.25rem' }}>AI Security Monitor</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                            Behavioral analysis detected unusual access patterns for <span style={{ fontWeight: 600 }}>Guest_User_02</span>.
                            Access has been temporarily restricted pending review. All other 24 accounts are secure.
                        </p>
                    </div>
                    <button className="btn-secondary" style={{ marginLeft: 'auto', fontSize: '0.8rem' }}>View Security Log</button>
                </div>
            </div>

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.875rem', borderBottom: '1px solid var(--border-light)' }}>
                            <th style={{ padding: '1rem' }}>User</th>
                            <th style={{ padding: '1rem' }}>Role</th>
                            <th style={{ padding: '1rem' }}>Security Status</th>
                            <th style={{ padding: '1rem' }}>Last Active</th>
                            <th style={{ padding: '1rem' }}>Risk Score</th>
                            <th style={{ padding: '1rem' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_USERS.map((user) => (
                            <tr key={user.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '50%',
                                            background: '#e2e8f0', color: '#64748b',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold'
                                        }}>
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 500 }}>{user.name}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <RoleBadge role={user.role} />
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                        <Lock size={14} color="var(--success)" />
                                        <span style={{ color: 'var(--success)' }}>MFA Enabled</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.lastAccess}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span className={`badge ${user.risk === 'Low' ? 'badge-success' : 'badge-warning'}`}>
                                        {user.risk}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button style={{ color: 'var(--text-muted)', background: 'none' }}><MoreVertical size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const RoleBadge = ({ role }: { role: string }) => {
    let color = '#64748b';
    let bg = '#f1f5f9';

    if (role === 'Administrator') { color = '#7c3aed'; bg = '#f3e8ff'; } // Purple
    if (role === 'Clinician') { color = '#0284c7'; bg = '#e0f2fe'; } // Blue
    if (role === 'Medical Coder') { color = '#059669'; bg = '#d1fae5'; } // Green

    return (
        <span style={{
            color, background: bg,
            padding: '4px 12px', borderRadius: '12px',
            fontSize: '0.75rem', fontWeight: 600
        }}>
            {role}
        </span>
    );
};

export default UserManagement;
