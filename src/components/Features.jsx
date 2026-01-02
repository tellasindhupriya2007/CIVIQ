import React from 'react';
import { Copy, RefreshCw, BarChart, ShieldCheck } from 'lucide-react';

export default function Features() {
    const features = [
        { name: 'Duplicate Issue Detection', icon: Copy, desc: 'Automatically identifies and merges similar reports.' },
        { name: 'Civic Recall', icon: RefreshCw, desc: 'Historical tracking of recurring infrastructure problems.' },
        { name: 'Adaptive Escalation', icon: BarChart, desc: 'Prioritizes urgent issues based on community impact.' },
        { name: 'Fiscal Sense', icon: ShieldCheck, desc: 'Transparent tracking of resource allocation.' },
    ];

    return (
        <section style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <h3 style={{
                    fontSize: '1.75rem',
                    marginBottom: 'var(--spacing-lg)',
                    textAlign: 'center'
                }}>
                    Key Automated Features
                </h3>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 'var(--spacing-lg)'
                }}>
                    {features.map((f, i) => (
                        <div key={i} style={{
                            padding: 'var(--spacing-lg)',
                            backgroundColor: 'var(--color-white)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--color-border)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center'
                        }}>
                            <div style={{
                                color: 'var(--color-accent)',
                                marginBottom: 'var(--spacing-md)',
                                display: 'flex',
                                justifyContent: 'center'
                            }}>
                                <f.icon size={32} />
                            </div>
                            <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>{f.name}</h4>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>
                                {f.desc} {/* Added description even if placeholder for better look */}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
