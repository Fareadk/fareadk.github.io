import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun, Menu, X, BadgeCheck, MessageSquare } from 'lucide-react';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Timeline from './components/Timeline';
import TechStack from './components/TechStack';
import Certifications from './components/Certifications';
import ContactHub from './components/ContactHub';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showContactHub, setShowContactHub] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDark = () => setDarkMode(!darkMode);

  const navLinks = [
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Journey', href: '#journey' },
    { name: 'Stack', href: '#stack' },
    { name: 'Certifications', href: '#certifications' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass-nav">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo Block */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 dark:bg-white rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="font-serif font-bold text-xl text-white dark:text-slate-900 tracking-tighter">MF</span>
            </div>
            <div className="hidden md:flex flex-col leading-none">
              <span className="font-bold text-sm tracking-wide">MUSTAPHA FARID</span>
              <div className="flex items-center gap-1 text-[10px] text-blue-600 dark:text-blue-400 font-medium uppercase tracking-wider">
                <span>Verified Pro</span>
                <BadgeCheck className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => setShowContactHub(true)}
              className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Let's Connect</span>
            </button>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800"></div>
            <button 
              onClick={toggleDark}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleDark}
              className="p-2 text-slate-600 dark:text-slate-400"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-900 dark:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-30 bg-white dark:bg-slate-950 pt-20 px-4 md:hidden"
        >
          <div className="flex flex-col gap-6 text-center">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif font-medium text-slate-900 dark:text-white"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => {
                setShowContactHub(true);
                setMobileMenuOpen(false);
              }}
              className="text-2xl font-serif font-medium text-blue-600 dark:text-blue-400 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" /> Let's Connect
            </button>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main className="pt-16">
        <Hero />
        <Portfolio />
        <Timeline />
        <TechStack />
        <Certifications />
      </main>

      {/* Footer */}
      <footer className="py-12 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="w-8 h-8 bg-slate-900 dark:bg-white rounded flex items-center justify-center">
              <span className="font-serif font-bold text-white dark:text-slate-900">MF</span>
            </div>
          </div>
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Mustapha Farid. Built with React, Tailwind, and Gemini AI.
          </p>
        </div>
      </footer>

      {/* Contact Hub Modal */}
      {showContactHub && (
        <ContactHub onClose={() => setShowContactHub(false)} />
      )}
    </div>
  );
}
