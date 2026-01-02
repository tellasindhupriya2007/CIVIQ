import React from 'react';
import { Bot, CheckCircle, FileText, Share2 } from 'lucide-react';

export default function HowItWorks() {
    return (
        <div style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--color-bg)' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 style={{
                    fontSize: '2.25rem',
                    marginBottom: 'var(--spacing-lg)',
                    color: 'var(--color-brand-dark)',
                    textAlign: 'center'
                }}>
                    How CIVIQ Works
                </h2>

                {/* Duplicate Issue Detection Section */}
                <div style={{
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--spacing-lg)',
                    marginTop: 'var(--spacing-lg)'
                }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-primary)',
                        borderBottom: '1px solid var(--color-border)',
                        paddingBottom: 'var(--spacing-sm)'
                    }}>
                        Duplicate Issue Detection — Fully Automated
                    </h3>

                    {/* Status Message */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-text-light)',
                        fontSize: '1rem',
                        fontStyle: 'italic'
                    }}>
                        <Bot size={20} />
                        <span>System automatically scanning for previously reported issues nearby...</span>
                    </div>

                    {/* Analysis Summary */}
                    <ul style={{
                        listStyle: 'none',
                        marginBottom: 'var(--spacing-md)',
                        paddingLeft: 'var(--spacing-md)'
                    }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
                            <span style={{ color: 'var(--color-accent)' }}>•</span> Similar issues found in the same location
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                            <span style={{ color: 'var(--color-accent)' }}>•</span> Different descriptions identified as the same problem
                        </li>
                    </ul>

                    {/* AgentForce Decision */}
                    <div style={{
                        backgroundColor: 'rgba(45, 212, 191, 0.1)', /* Subtle accent bg */
                        border: '1px solid var(--color-accent)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-md)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)'
                    }}>
                        <CheckCircle size={20} color="var(--color-accent)" />
                        <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                            AgentForce Decision:<br />
                            Duplicate issue detected automatically
                        </span>
                    </div>

                    {/* System Action */}
                    <div style={{
                        marginBottom: 'var(--spacing-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        backgroundColor: 'rgba(74, 93, 117, 0.1)', /* Subtle primary bg */
                        border: '1px solid var(--color-primary)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--spacing-md)'
                    }}>
                        <Share2 size={20} color="var(--color-primary)" />
                        <span style={{ fontWeight: 600 }}>
                            Salesforce Action:<br />
                            Complaint linked to an existing case to avoid duplication
                        </span>
                    </div>

                    {/* Salesforce Reference */}
                    <p style={{
                        fontSize: '0.85rem',
                        color: 'var(--color-text-light)',
                        borderTop: '1px solid var(--color-border)',
                        paddingTop: 'var(--spacing-md)',
                        marginTop: 'var(--spacing-md)'
                    }}>
                        This entire process runs automatically without human intervention.
                    </p>

                </div>
            </div>
        </div>
    );
}
