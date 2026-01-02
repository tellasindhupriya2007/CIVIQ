import React from 'react';
import { Bot, CheckCircle, Share2 } from 'lucide-react';

export default function HowItWorksSection() {
    return (
        <section style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--color-bg)' }}>
            <div className="container">
                <h2 style={{
                    fontSize: '2.5rem', /* Large and bold as requested */
                    fontWeight: 'bold',
                    marginBottom: 'var(--spacing-sm)',
                    color: 'var(--color-brand-dark)',
                    textAlign: 'center'
                }}>
                    How CIVIQ Works
                </h2>

                <p style={{
                    textAlign: 'center',
                    fontSize: '1.2rem',
                    color: 'var(--color-text-light)',
                    marginBottom: 'var(--spacing-xl)',
                    maxWidth: '800px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    CIVIQ uses automated AI-driven logic to reduce duplicate complaints and improve accountability without human intervention.
                </p>

                {/* Subsection: Duplicate Issue Detection */}
                <div style={{
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--spacing-lg)',
                    maxWidth: '900px',
                    margin: '0 auto'
                }}>
                    <h3 style={{
                        fontSize: '1.75rem',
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

                    {/* Automated Analysis Bullets */}
                    <ul style={{
                        listStyle: 'none',
                        marginBottom: 'var(--spacing-md)',
                        paddingLeft: 'var(--spacing-md)'
                    }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
                            <span style={{ color: 'var(--color-accent)' }}>•</span> Similar issues detected in the same area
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

                    {/* Salesforce Action */}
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

                    {/* Footer Note */}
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

                {/* Subsection: Civic Recall */}
                <div style={{
                    backgroundColor: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--spacing-lg)',
                    maxWidth: '900px',
                    margin: 'var(--spacing-lg) auto 0' /* Margin top to separate cards */
                }}>
                    <h3 style={{
                        fontSize: '1.75rem',
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-primary)',
                        borderBottom: '1px solid var(--color-border)',
                        paddingBottom: 'var(--spacing-sm)'
                    }}>
                        Civic Recall — Automated Historical Intelligence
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
                        <span>System automatically reviewing historical civic issues in this area...</span>
                    </div>

                    {/* Historical Analysis Summary */}
                    <ul style={{
                        listStyle: 'none',
                        marginBottom: 'var(--spacing-md)',
                        paddingLeft: 'var(--spacing-md)'
                    }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
                            <span style={{ color: 'var(--color-accent)' }}>•</span> This issue has occurred multiple times in the past
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
                            <span style={{ color: 'var(--color-accent)' }}>•</span> Similar problems were previously marked as resolved
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                            <span style={{ color: 'var(--color-accent)' }}>•</span> Pattern of recurrence detected
                        </li>
                    </ul>

                    {/* AgentForce Insight */}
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
                            AgentForce Insight:<br />
                            High likelihood of recurrence based on historical patterns
                        </span>
                    </div>

                    {/* Salesforce Action */}
                    <div style={{
                        marginBottom: 'var(--spacing-md)',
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
                            Historical context attached to the complaint for informed resolution
                        </span>
                    </div>

                    {/* Suggested Solution Note */}
                    <p style={{
                        fontSize: '0.95rem',
                        color: 'var(--color-text)',
                        marginBottom: 'var(--spacing-lg)',
                        paddingLeft: 'var(--spacing-lg)',
                        borderLeft: '4px solid var(--color-accent)',
                        fontStyle: 'italic'
                    }}>
                        "Previously successful resolution method identified from past cases"
                    </p>

                    {/* Footer Note */}
                    <p style={{
                        fontSize: '0.85rem',
                        color: 'var(--color-text-light)',
                        borderTop: '1px solid var(--color-border)',
                        paddingTop: 'var(--spacing-md)',
                        marginTop: 'var(--spacing-md)'
                    }}>
                        This analysis runs automatically using historical data without human intervention.
                    </p>
                </div>
            </div>
        </section>
    );
}
