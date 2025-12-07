import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, FileText, Activity, User, X, Heart, Thermometer } from 'lucide-react';
import BodyMap from '../components/BodyMap';

const MOCK_PATIENTS = [
    { id: 1, name: "Alice Freeman", dob: "1985-04-12", gender: "F", lastVisit: "2023-10-24", status: "Active", risk: "Medium" },
    { id: 2, name: "Marcus Chen", dob: "1978-09-30", gender: "M", lastVisit: "2023-10-24", status: "Active", risk: "Low" },
    { id: 3, name: "Sarah Jones", dob: "1992-01-15", gender: "F", lastVisit: "2023-10-23", status: "Inactive", risk: "High" },
    { id: 4, name: "Robert Taylor", dob: "1965-11-20", gender: "M", lastVisit: "2023-10-20", status: "Active", risk: "Low" },
    { id: 5, name: "Emily Wilson", dob: "2001-07-08", gender: "F", lastVisit: "2023-10-18", status: "Active", risk: "Medium" },
];

const Patients: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedPatient, setSelectedPatient] = useState<any>(null);
    const [selectedBodyPart, setSelectedBodyPart] = useState<any>(null);

    const filteredPatients = MOCK_PATIENTS.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', height: 'calc(100vh - 4rem)' }}>
            {/* Patient List Section */}
            <div style={{ flex: selectedPatient ? 2 : 1, transition: 'all 0.3s ease' }}>
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Patient Directory</h1>
                        <p className="text-muted">Manage patient records and clinical history.</p>
                    </div>
                    {!selectedPatient && (
                        <button className="btn-primary">
                            + New Patient
                        </button>
                    )}
                </header>

                <div className="card" style={{ marginBottom: '2rem', height: 'calc(100% - 100px)', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', gap: '1rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', position: 'sticky', top: 0, background: 'white', zIndex: 10 }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                            <input
                                placeholder="Search..."
                                style={{ paddingLeft: '2.5rem' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Filter size={18} />
                            Filters
                        </button>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                <th style={{ padding: '1rem' }}>Patient Name</th>
                                {!selectedPatient && (
                                    <>
                                        <th style={{ padding: '1rem' }}>DOB / Gender</th>
                                        <th style={{ padding: '1rem' }}>Last Visit</th>
                                        <th style={{ padding: '1rem' }}>Status</th>
                                        <th style={{ padding: '1rem' }}>Records</th>
                                    </>
                                )}
                                <th style={{ padding: '1rem' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPatients.map((patient) => (
                                <tr
                                    key={patient.id}
                                    style={{
                                        borderBottom: '1px solid var(--border-light)',
                                        background: selectedPatient?.id === patient.id ? 'var(--bg-body)' : 'transparent',
                                        cursor: 'pointer'
                                    }}
                                    className="hover-row"
                                    onClick={() => setSelectedPatient(patient)}
                                >
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{
                                                width: '36px', height: '36px', borderRadius: '50%',
                                                background: selectedPatient?.id === patient.id ? 'var(--primary)' : 'var(--bg-sidebar)', color: 'white',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '0.875rem', fontWeight: 600
                                            }}>
                                                {patient.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 500 }}>{patient.name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MRN-{1000 + patient.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    {!selectedPatient && (
                                        <>
                                            <td style={{ padding: '1rem' }}>
                                                <div>{patient.dob}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{patient.gender}</div>
                                            </td>
                                            <td style={{ padding: '1rem' }}>{patient.lastVisit}</td>
                                            <td style={{ padding: '1rem' }}>
                                                <span className={`badge ${patient.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                                                    {patient.status}
                                                </span>
                                            </td>
                                            <td style={{ padding: '1rem' }}>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button className="btn-secondary" style={{ padding: '0.25rem 0.5rem' }} title="Clinical Notes">
                                                        <FileText size={16} />
                                                    </button>
                                                    <button className="btn-secondary" style={{ padding: '0.25rem 0.5rem' }} title="Vitals History">
                                                        <Activity size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    )}
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        {selectedPatient?.id === patient.id ? (
                                            <div style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>›</div>
                                        ) : (
                                            <button style={{ background: 'none', color: 'var(--text-muted)' }}>
                                                <MoreHorizontal size={20} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Patient Detail / Digital Twin Section */}
            {selectedPatient && (
                <div className="animate-fade-in" style={{ flex: 3, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Digital Twin: {selectedPatient.name}</h2>
                            <p className="text-muted">Interactive Health Visualization</p>
                        </div>
                        <button onClick={() => setSelectedPatient(null)} style={{ background: 'none', color: 'var(--text-muted)' }}>
                            <X size={24} />
                        </button>
                    </div>

                    <div className="grid-cols-2" style={{ alignItems: 'start', gap: '2rem' }}>
                        {/* Left: The Body Map */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem', background: 'linear-gradient(to bottom, #ffffff, #f8fafc)' }}>
                            <BodyMap onPartSelect={(label, condition) => setSelectedBodyPart({ label, condition })} />
                            <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                                Hover and click body regions to view active conditions and history.
                            </p>
                        </div>

                        {/* Right: Info Panel */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Vitals */}
                            <div className="card grid-cols-2" style={{ gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ padding: '0.5rem', background: '#fee2e2', color: '#ef4444', borderRadius: '8px' }}>
                                        <Heart size={20} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Heart Rate</div>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>78 bpm</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ padding: '0.5rem', background: '#ffedd5', color: '#f97316', borderRadius: '8px' }}>
                                        <Thermometer size={20} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Temp</div>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>98.6°F</div>
                                    </div>
                                </div>
                            </div>

                            {/* Condition Detail */}
                            <div className="card glass" style={{ border: 'none', background: selectedBodyPart ? 'var(--bg-card)' : 'rgba(2, 132, 199, 0.05)' }}>
                                {selectedBodyPart ? (
                                    <div className="animate-fade-in">
                                        <h3 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                                            {selectedBodyPart.label}
                                        </h3>
                                        {selectedBodyPart.condition ? (
                                            <>
                                                <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '16px', background: '#fee2e2', color: '#b91c1c', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem' }}>
                                                    {selectedBodyPart.condition}
                                                </div>
                                                <div style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                                                    <p style={{ marginBottom: '0.5rem' }}><strong>Recent Activity:</strong> Patient reported productive cough and mild dyspnea.</p>
                                                    <p><strong>Plan:</strong> Prescribed Azithromycin 500mg. Follow up in 3 days.</p>
                                                </div>
                                            </>
                                        ) : (
                                            <p style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <span style={{ fontSize: '1.25rem' }}>✓</span> No active conditions reported in this region.
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>
                                        <User size={32} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                                        <p>Select a body region to view details.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Patients;
