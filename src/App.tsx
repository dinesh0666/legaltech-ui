import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css'
import { ChatInterface } from './components/ChatInterface';
import { OnboardingGuide } from './components/OnboardingGuide';
import { Sidebar } from './components/Sidebar';
import { Menu } from 'lucide-react';

function App() {
  const { t, i18n } = useTranslation();
  const [token, setToken] = useState<string | null>(localStorage.getItem('access_token'));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Check for token in URL (from Google Redirect)
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('token');
    if (urlToken) {
      localStorage.setItem('access_token', urlToken);
      setToken(urlToken);
      // Clean URL
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const handleLogin = () => {
    window.location.href = 'http://localhost:3000/auth/google';
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
  }

  // Not Logged In View (Premium Login)
  if (!token) {
    return (
      <div className="min-h-screen w-full bg-navy-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-mesh-gradient opacity-60"></div>

        <div className="relative glass-panel p-10 rounded-3xl text-center max-w-md w-full animate-fade-in-up">

          <div className="w-20 h-20 bg-gradient-to-tr from-navy-800 to-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/10 shadow-glow">
            <ShieldCheck size={40} className="text-amber-500" />
          </div>

          <h1 className="text-4xl font-extrabold mb-3 text-white tracking-tight">{t('welcome')}</h1>
          <p className="text-slate-400 mb-10 text-lg font-light leading-relaxed">
            The Premier AI Legal Assistant for UAE Regulations, Labor Law, and Compliance.
          </p>

          <button
            onClick={handleLogin}
            className="w-full group flex items-center justify-center gap-3 px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-all duration-300 backdrop-blur-md shadow-lg hover:shadow-glow/50"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 opacity-80 group-hover:opacity-100" />
            <span className="text-white font-semibold tracking-wide">Enter with Google</span>
          </button>

          <div className="mt-8 text-xs text-slate-500 uppercase tracking-widest">
            Secure • Confidential • Precise
          </div>
        </div>
      </div>
    );
  }

  // Logged In View (Sidebar + Chat) - Premium Layout
  return (
    <div className="flex h-screen bg-navy-950 overflow-hidden relative font-sans">

      {/* Background Mesh for entire app */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-40 pointer-events-none"></div>

      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onNewChat={() => console.log('New chat')}
        handleLogout={handleLogout}
        toggleLanguage={toggleLanguage}
      />

      <div className="flex-1 flex flex-col h-full relative z-10">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center p-4 border-b border-white/5 bg-navy-950/80 backdrop-blur-md">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-slate-300">
            <Menu size={24} />
          </button>
          <span className="ml-3 font-bold text-lg text-white tracking-tight">UAE Legal AI</span>
        </div>

        {/* Main Chat Area */}
        <main className="flex-1 overflow-hidden relative">
          <ChatInterface />
        </main>
      </div>

      <OnboardingGuide />
    </div>
  )
}

// Icon helper
import { ShieldCheck } from 'lucide-react';

export default App
