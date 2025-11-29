import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import Login from './pages/Login';
import Communities from './pages/Communities';
import Stories from './pages/Stories';
import Features from './pages/Features';

// Placeholder components for routes not fully implemented in this demo
const Doctors = () => <div className="p-20 text-center text-2xl">Doctor Recommendations Coming Soon</div>;
const About = () => <div className="p-20 text-center text-2xl">About HealConnect</div>;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {!isLoginPage && <Header />}
      <main>
        {children}
      </main>
      {!isLoginPage && (
        <footer className="bg-slate-50 border-t border-slate-200 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
            <p className="mb-4">HealConnect © 2024</p>
            <div className="flex justify-center gap-6 text-sm">
              <a href="#" className="hover:text-teal-600">Privacy Policy</a>
              <a href="#" className="hover:text-teal-600">Terms of Service</a>
              <a href="#" className="hover:text-teal-600">Contact Us</a>
            </div>
          </div>
        </footer>
      )}
      <ChatBot />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/features" element={<Features />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
