import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuctionProvider } from './context/AuctionContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AuctionPage from './pages/AuctionPage';
import TeamsPage from './pages/TeamsPage';
import './App.css';

function App() {
  return (
    <AuctionProvider>
      <div className="min-h-screen bg-stadium-dark">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auction" element={<AuctionPage />} />
            <Route path="/teams" element={<TeamsPage />} />
          </Routes>
        </main>
      </div>
    </AuctionProvider>
  );
}

export default App;
