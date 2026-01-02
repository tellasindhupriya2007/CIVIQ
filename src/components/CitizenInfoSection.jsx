import React from 'react';

export default function CitizenInfoSection() {
    return (
        <section style={{
            padding: 'var(--spacing-xl) 0',
            backgroundColor: 'var(--color-bg)',
            borderTop: '1px solid var(--color-border)',
            textAlign: 'center'
        }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 style={{
                    fontSize: '1.5rem',
                    marginBottom: 'var(--spacing-md)',
                    color: 'var(--color-brand-dark)'
                }}>
                    What Happens After You Report an Issue?
                </h2>
                <p style={{
                    fontSize: '1.1rem',
                    color: 'var(--color-text-light)',
                    lineHeight: '1.6'
                }}>
                    Once an issue is reported, CIVIQ automatically checks for similar past reports, reviews historical patterns, and routes the issue appropriately. No follow-ups or manual tracking are required from the citizen.
                </p>
            </div>
        </section>
    );
}
