import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function Hero() {
    return (
        <section style={{
            padding: 'var(--spacing-xl) 0',
            textAlign: 'center',
            backgroundColor: 'var(--color-white)',
            borderBottom: '1px solid var(--color-border)'
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: '4.5rem',
                    fontFamily: 'var(--font-brand)',
                    fontWeight: '900', /* Using 900 if available, or fall back to 800 */
                    letterSpacing: '0.1em',
                    marginBottom: 'var(--spacing-md)',
                    color: 'var(--color-brand-dark)',
                    textTransform: 'uppercase' /* Ensuring visual distinctness */
                }}>
                    CIVIQ
                </h2>
                <p style={{
                    fontSize: '1.25rem',
                    marginBottom: 'var(--spacing-lg)',
                    color: 'var(--color-text-light)',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    A smarter way for cities to respond to civic issues
                </p>
                <button className="btn btn-primary" style={{ fontSize: '1.1rem' }}>
                    Report an Issue
                </button>
            </div>
        </section>
    );
}
