import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-white)',
            padding: 'var(--spacing-lg) 0',
            marginTop: 'auto'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 'var(--spacing-md)'
            }}>
                <div>
                    <span style={{ fontFamily: 'var(--font-brand)', fontWeight: '800', letterSpacing: '0.05em', fontSize: '1.1rem' }}>CIVIQ</span> &copy; {new Date().getFullYear()}
                </div>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                    <a href="#" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Privacy Policy</a>
                    <a href="#" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Terms of Service</a>
                    <a href="#" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Contact</a>
                </div>
            </div>
        </footer>
    );
}
