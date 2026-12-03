import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import TorusSolutions from './pages/TorusSolutions';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2a2a2a] selection:bg-blue-600 selection:text-white">
      <Header />
      <main className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/torus-solutions" element={<TorusSolutions />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/post/:slug" element={<BlogPost />} />
          {/* Fallback to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
