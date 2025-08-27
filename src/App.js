import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Languages from './components/Languages';
import EarlyAccess from './components/EarlyAccess';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Features />
        <Languages />
        <EarlyAccess />
      </main>
      <Footer />
    </div>
  );
}

export default App;
