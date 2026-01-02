import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HowItWorks from './pages/HowItWorks';
import Home from './pages/Home';
import { useState } from 'react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'how-it-works': return <HowItWorks />;
      default: return <Home />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header onNavigate={setCurrentPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;
