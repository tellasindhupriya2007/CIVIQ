import React from 'react';
import { Menu } from 'lucide-react';

export default function Header({ onNavigate }) {
    // ...
    return (
        <header style={{
            backgroundColor: 'var(--color-white)',
            color: 'var(--color-text)',
            borderBottom: '1px solid var(--color-border)'
        }}>
            <div className="container" style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                    style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}
                    onClick={() => onNavigate('home')}
                >
                    <h1 style={{
                        fontSize: '1.75rem',
                        fontFamily: 'var(--font-brand)',
                        fontWeight: '800',
                        letterSpacing: '0.05em',
                        color: 'var(--color-brand-dark)'
                    }}>
                        CIVIQ
                    </h1>
                </div>

                <nav style={{ display: 'none', md: { display: 'flex' } /* Simple responsive stub */ }} className="desktop-nav">
                    <ul style={{ display: 'flex', listStyle: 'none', gap: 'var(--spacing-lg)' }}>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} style={{ fontWeight: 600, color: 'var(--color-primary)' }}>Home</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('how-it-works'); }} style={{ fontWeight: 600, color: 'var(--color-primary)' }}>How CIVIQ Works</a></li>
                    </ul>
                </nav>

                {/* Mobile menu placeholder */}
                <div className="mobile-menu" style={{ display: 'none' }}>
                    {/* In a real responsive impl we'd hide desktop nav and show this button */}
                    <Menu />
                </div>
            </div>
            {/* Quick hack for responsive visibility without heavier CSS modules yet */}
            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu { display: block !important; }
        }
        @media (min-width: 769px) {
           .mobile-menu { display: none !important; }
        }
      `}</style>
        </header>
    );
}
