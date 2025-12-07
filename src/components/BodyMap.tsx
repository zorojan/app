import React, { useState } from 'react';

interface BodyPartProps {
    d: string;
    id: string;
    label: string;
    condition?: string;
    color?: string;
    onClick: (id: string, label: string, condition?: string) => void;
}

const BodyPart: React.FC<BodyPartProps> = ({ d, id, label, condition, color, onClick }) => {
    const [hover, setHover] = useState(false);

    // Default color is neutral gray, active condition gets custom color (e.g. red/orange)
    const fill = condition ? (color || '#ef4444') : (hover ? '#cbd5e1' : '#e2e8f0');

    return (
        <g
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={() => onClick(id, label, condition)}
            style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
        >
            <path d={d} fill={fill} stroke="white" strokeWidth="1" />
            {condition && (
                <circle cx="0" cy="0" r="0" fill={color || '#ef4444'} className="pulse-circle">
                    <animate attributeName="r" from="2" to="10" dur="1.5s" repeatCount="indefinite" values="2; 10; 2" opacity="0.5" />
                    <animate attributeName="opacity" from="0.8" to="0" dur="1.5s" repeatCount="indefinite" />
                </circle>
            )}
        </g>
    );
};

interface BodyMapProps {
    onPartSelect: (label: string, condition?: string) => void;
}

const BodyMap: React.FC<BodyMapProps> = ({ onPartSelect }) => {
    // Simplified SVG paths (abstract representation)
    const paths = {
        head: "M100 20 Q100 0 125 0 T150 20 Q150 50 125 50 T100 20",
        chest: "M80 60 L170 60 L160 140 L90 140 Z",
        lArm: "M80 60 L50 130 L70 140 L90 70 Z",
        rArm: "M170 60 L200 130 L180 140 L160 70 Z",
        abdomen: "M90 140 L160 140 L150 200 L100 200 Z",
        legs: "M100 200 L150 200 L140 330 L110 330 Z" // Merged legs for simplicity
    };

    return (
        <div style={{ position: 'relative', width: '300px', height: '400px', margin: '0 auto' }}>
            <svg viewBox="0 0 250 350" style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
                <BodyPart
                    id="head" d={paths.head} label="Head & Neck"
                    condition="Migraine (Chronic)" color="#f59e0b"
                    onClick={onPartSelect}
                />
                <BodyPart
                    id="chest" d={paths.chest} label="Thorax / Lungs"
                    condition="Acute Bronchitis" color="#ef4444"
                    onClick={onPartSelect}
                />
                <BodyPart
                    id="lArm" d={paths.lArm} label="Left Upper Extremity"
                    onClick={onPartSelect}
                />
                <BodyPart
                    id="rArm" d={paths.rArm} label="Right Upper Extremity"
                    onClick={onPartSelect}
                />
                <BodyPart
                    id="abdomen" d={paths.abdomen} label="Abdomen"
                    condition="Gastritis (Resolved)" color="#10b981"
                    onClick={onPartSelect}
                />
                <BodyPart
                    id="legs" d={paths.legs} label="Lower Extremities"
                    onClick={onPartSelect}
                />
            </svg>

            {/* Status Legend */}
            <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'rgba(255,255,255,0.8)', padding: '0.5rem', borderRadius: '8px', fontSize: '0.75rem', backdropFilter: 'blur(4px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.25rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} /> Active
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.25rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} /> Chronic
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} /> Resolved
                </div>
            </div>
        </div>
    );
};

export default BodyMap;
