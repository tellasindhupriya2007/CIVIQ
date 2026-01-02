import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorksSection from '../components/HowItWorksSection';
import CitizenInfoSection from '../components/CitizenInfoSection';

export default function Home() {
    return (
        <main>
            <Hero />
            <Features />
            <HowItWorksSection />
            <CitizenInfoSection />
        </main>
    );
}
