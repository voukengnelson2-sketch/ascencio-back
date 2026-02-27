import React, { useState, useEffect } from 'react';
import { 
  Search, 
  User, 
  MessageSquare, 
  Heart, 
  X, 
  Building2,
  Bell,
  ArrowRightLeft,
  Lock,
  Mail,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Écran de Login ---
const LoginScreen = ({ onLogin }: { onLogin: () => void }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6 max-w-md mx-auto shadow-2xl font-sans">
    <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-8 text-center">
      <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-xl">
        <ArrowRightLeft className="text-white w-8 h-8" />
      </div>
      <h1 className="text-4xl font-black text-indigo-600 tracking-tighter italic uppercase">ASCENCIO</h1>
      <p className="text-slate-500 font-medium">L'alternance en un swipe.</p>
    </motion.div>
    <div className="w-full space-y-4">
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input type="email" placeholder="Email étudiant (@hetic.net)" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none" />
      </div>
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input type="password" placeholder="Mot de passe" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none" />
      </div>
      <button onClick={onLogin} className="w-full py-4 bg-indigo-600 text-white font-black rounded-xl shadow-lg shadow-indigo-100 uppercase tracking-widest active:scale-95 transition-all">
        Se connecter
      </button>
    </div>
  </div>
);

// --- Dashboard Étudiant ---
const StudentDashboard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [activeTab, setActiveTab] = useState<'swipe' | 'chat' | 'profile'>('swipe');
  const [showMatch, setShowMatch] = useState(false);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  
  // --- ÉTAPE BACK-END : Gestion des offres ---
  const [offers, setOffers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Appel à ton serveur Node.js (Port 5000)
    fetch('http://localhost:5000/api/offers')
      .then(res => res.json())
      .then(data => {
        setOffers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur de connexion au serveur:", err);
        setLoading(false);
      });
  }, []);

  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem('ascencio_chats');
    return saved ? JSON.parse(saved) : [
      { id: 1, sender: 'Canal+', text: "Bonjour Nelson ! Ton profil nous intéresse.", time: '10:00' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('ascencio_chats', JSON.stringify(chatHistory));
  }, [chatHistory]);

  const handleSwipe = (dir: 'left' | 'right') => {
    if (offers.length === 0) return;
    setDirection(dir);
    if (dir === 'right' && Math.random() > 0.4) setShowMatch(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % offers.length);
      setDirection(null);
      if (showMatch) setTimeout(() => setShowMatch(false), 2000);
    }, 300);
  };

  // Affichage pendant le chargement des données
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-black text-indigo-600 uppercase tracking-widest text-xs">Connexion au serveur...</p>
      </div>
    );
  }

  // Affichage si le serveur est éteint ou vide
  if (offers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white p-10 text-center">
        <X className="text-rose-500 mb-4" size={48} />
        <h2 className="font-black text-slate-800 uppercase italic mb-2">Serveur Hors-Ligne</h2>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Vérifie que ton terminal 'ascencio-back' affiche bien "SERVEUR LANCÉ SUR PORT 5000"</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto relative overflow-hidden shadow-2xl border-x border-slate-100 font-sans">
      <AnimatePresence>
        {showMatch && (
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.2, opacity: 0 }} className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-indigo-600/95 backdrop-blur-md p-10 text-center text-white">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl animate-bounce"><Heart className="text-indigo-600 w-10 h-10" fill="currentColor" /></div>
            <h2 className="text-3xl font-black italic mb-2 uppercase tracking-tighter">MATCH RÉUSSI !</h2>
            <button onClick={() => { setShowMatch(false); setActiveTab('chat'); setSelectedChat(offers[currentIndex].company); }} className="px-8 py-3 bg-white text-indigo-600 font-black rounded-xl uppercase text-[10px] tracking-widest mt-4">Discuter</button>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="p-4 flex justify-between items-center bg-white border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-lg"><ArrowRightLeft className="text-white w-5 h-5" /></div>
          <span className="font-black text-xl tracking-tighter text-indigo-600 italic uppercase">ASCENCIO</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-500 flex items-center justify-center text-emerald-700 text-xs font-black">NV</div>
      </header>

      <main className="flex-1 p-4 flex flex-col relative overflow-hidden bg-white">
        {activeTab === 'swipe' ? (
          <>
            <div className="mb-4"><h2 className="text-2xl font-black text-slate-800 tracking-tighter uppercase italic">Découvrir</h2><p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Via Serveur HETIC</p></div>
            <div className="relative flex-1 perspective-1000">
              <AnimatePresence mode="wait">
                <motion.div key={currentIndex} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1, x: direction === 'left' ? -500 : direction === 'right' ? 500 : 0, rotate: direction === 'left' ? -10 : direction === 'right' ? 10 : 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="absolute inset-0 bg-slate-100 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                  <img src={offers[currentIndex].image || "https://images.unsplash.com/photo-1497215728101-856f4ea42174"} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent flex flex-col justify-end p-6 text-white">
                    <h3 className="text-2xl font-black leading-none mb-1 uppercase italic">{offers[currentIndex].role}</h3>
                    <p className="text-emerald-400 font-black flex items-center gap-1 uppercase text-[10px] mb-4"><Building2 size={12} /> {offers[currentIndex].company}</p>
                    <div className="flex flex-wrap gap-1">
                      {offers[currentIndex].tags?.map((tag: string) => <span key={tag} className="bg-white/20 backdrop-blur-md px-2 py-1 rounded text-[9px] font-black uppercase">{tag}</span>)}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex justify-center gap-6 py-6">
              <button onClick={() => handleSwipe('left')} className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-rose-500 active:scale-90 transition-all border border-slate-100"><X size={28} /></button>
              <button onClick={() => handleSwipe('right')} className="w-14 h-14 rounded-full bg-emerald-500 shadow-lg flex items-center justify-center text-white active:scale-90 transition-all"><Heart size={28} fill="currentColor" /></button>
            </div>
          </>
        ) : activeTab === 'chat' ? (
          <div className="flex flex-col h-full animate-in fade-in duration-500">
            {!selectedChat ? (
              <div className="space-y-3">
                <h2 className="text-2xl font-black text-slate-800 tracking-tighter uppercase italic mb-4">Messages</h2>
                <div onClick={() => setSelectedChat('Canal+')} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-100 transition-all">
                  <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-black text-[10px]">C+</div>
                  <div className="flex-1"><div className="flex justify-between items-center"><p className="font-black text-slate-800 uppercase text-xs">Canal+</p><span className="text-[8px] text-indigo-400 font-black">ACTIF</span></div><p className="text-[10px] text-slate-500 font-bold">Nouveau match !</p></div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <div className="p-3 bg-white border-b flex items-center gap-3"><button onClick={() => setSelectedChat(null)} className="text-indigo-600 font-black">←</button><p className="font-black text-[10px] uppercase">{selectedChat}</p></div>
                <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                  {chatHistory.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'Nelson' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`p-3 rounded-xl max-w-[85%] text-[11px] font-bold ${msg.sender === 'Nelson' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-100'}`}>{msg.text}</div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-white border-t flex gap-2"><input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Message..." className="flex-1 bg-slate-50 border-none rounded-lg px-4 py-2 text-xs focus:ring-1 focus:ring-indigo-600 outline-none" /><button onClick={() => { if(newMessage) { setChatHistory([...chatHistory, { id: Date.now(), sender: 'Nelson', text: newMessage, time: '14:30' }]); setNewMessage(""); } }} className="bg-indigo-600 text-white p-2 rounded-lg"><Send size={16} /></button></div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 text-2xl font-black mb-4">NV</div>
            <h2 className="text-xl font-black text-slate-800 italic uppercase">Nelson Voukeng</h2>
            <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mt-2 mb-6">Web Développeur - B1 HETIC</p>
            <button className="px-8 py-3 bg-indigo-600 text-white font-black rounded-xl uppercase text-[9px] tracking-widest">Editer Profil</button>
          </div>
        )}
      </main>

      <nav className="border-t border-slate-100 p-4 flex justify-around items-center bg-white">
        {[ {id: 'swipe', icon: Search, label: 'Swipe'}, {id: 'chat', icon: MessageSquare, label: 'Chat'}, {id: 'profile', icon: User, label: 'Profil'} ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex flex-col items-center gap-1 ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-300'}`}>
            <tab.icon size={20} strokeWidth={3} />
            <span className="text-[8px] font-black uppercase">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

// --- App Principal ---
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('ascencio_logged') === 'true');
  const [view, setView] = useState<'student' | 'school'>('student');

  if (!isLoggedIn) return <LoginScreen onLogin={() => { localStorage.setItem('ascencio_logged', 'true'); setIsLoggedIn(true); }} />;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="fixed bottom-4 right-4 z-50 flex gap-2">
        <button onClick={() => setView('student')} className={`px-4 py-2 rounded-lg text-[9px] font-black shadow-xl ${view === 'student' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400'}`}>ÉTUDIANT</button>
        <button onClick={() => setView('school')} className={`px-4 py-2 rounded-lg text-[9px] font-black shadow-xl ${view === 'school' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400'}`}>ÉCOLE</button>
      </div>
      {view === 'student' ? <StudentDashboard /> : (
        <div className="max-w-md mx-auto h-screen bg-white p-8 shadow-2xl flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-black text-slate-800 italic uppercase tracking-tighter mb-2">Administration</h2>
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] mb-10">Promotion B1 HETIC</p>
          <div className="w-full space-y-4">
            <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100"><p className="text-3xl font-black text-indigo-600 leading-none">84%</p><p className="text-[8px] font-black uppercase text-slate-400 mt-2">Placements</p></div>
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100"><p className="text-3xl font-black text-emerald-600 leading-none">156</p><p className="text-[8px] font-black uppercase text-slate-400 mt-2">Inscrits</p></div>
          </div>
        </div>
      )}
    </div>
  );
}