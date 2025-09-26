import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CurrentIssue from './pages/CurrentIssue';
import PastIssues from './pages/PastIssues';
import About from './pages/About';
import Subscribe from './pages/Subscribe';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-warm-white dark:bg-charcoal transition-colors duration-500">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/current-issue" element={<CurrentIssue />} />
            <Route path="/past-issues" element={<PastIssues />} />
            <Route path="/about" element={<About />} />
            <Route path="/subscribe" element={<Subscribe />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;