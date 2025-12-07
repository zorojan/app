import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Code2, Settings, Activity, User, DollarSign, BarChart3, Users } from 'lucide-react';
import MediChat from './MediChat';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                backgroundColor: 'var(--bg-sidebar)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                padding: '2rem 1rem',
                position: 'fixed',
                height: '100%',
                left: 0,
                top: 0
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
                    <Activity size={32} color="var(--primary)" />
                    <div>
                        <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>MediCode AI</h1>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Documentation Assistant</p>
                    </div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />

                    <div style={{ margin: '1rem 0 0.5rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Clinical
                    </div>
                    <NavItem to="/patients" icon={<User size={20} />} label="Patients" />
                    <NavItem to="/clinician" icon={<FileText size={20} />} label="Clinician Notes" />

                    <div style={{ margin: '1rem 0 0.5rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Revenue
                    </div>
                    <NavItem to="/coding" icon={<Code2 size={20} />} label="Coding Queue" />
                    <NavItem to="/claims" icon={<DollarSign size={20} />} label="Claims" />
                    <NavItem to="/analytics" icon={<BarChart3 size={20} />} label="Analytics" />

                    <div style={{ margin: '1rem 0 0.5rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Admin
                    </div>
                    <NavItem to="/users" icon={<Users size={20} />} label="Team & Roles" />
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
                </div>
            </aside>

            {/* Main Content */}
            <main style={{
                marginLeft: '260px',
                width: 'calc(100% - 260px)',
                padding: '2rem'
            }}>
                {children}
            </main>

            <MediChat />
        </div>
    );
};

const NavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `
      nav-item
      ${isActive ? 'active' : ''}
    `}
        style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            color: isActive ? 'white' : 'var(--text-muted)',
            backgroundColor: isActive ? 'var(--primary)' : 'transparent',
            textDecoration: 'none',
            transition: 'all 0.2s',
        })}
    >
        {icon}
        <span style={{ fontWeight: 500 }}>{label}</span>
    </NavLink>
);

export default Layout;
