import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaCalendar, FaImages, FaEnvelope, FaClock, FaGift, FaUsers } from "react-icons/fa"; // Adicionei FaUsers para a social
import Header from './components/Header';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import SocialGallery from './components/SocialGallery';
import Letter from './components/Letter';
// import Quiz from './components/Quiz'; // Quiz desativado temporariamente
import Future from './components/Future';
import Surprise from './components/Surprise';

function App() {
  const [currentSection, setCurrentSection] = useState('header');

  const sections = {
    header: <Header onNext={() => setCurrentSection('timeline')} />,
    timeline: <Timeline onNext={() => setCurrentSection('gallery')} />,
    gallery: <Gallery onNext={() => setCurrentSection('social')} />, // Galeria original
    social: <SocialGallery onNext={() => setCurrentSection('letter')} />, // Galeria social
    letter: <Letter onNext={() => setCurrentSection('future')} />,
    // quiz: <Quiz onNext={() => setCurrentSection('future')} />, // desativado
    future: <Future onNext={() => setCurrentSection('surprise')} />,
    surprise: <Surprise />,
  };

  const navItems = [
    { key: 'header', icon: <FaHeart />, label: 'Início' },
    { key: 'timeline', icon: <FaCalendar />, label: 'Linha do Tempo' },
    { key: 'gallery', icon: <FaImages />, label: 'Galeria' }, // Galeria original
    { key: 'social', icon: <FaUsers />, label: 'Rede do Casal' }, // Galeria social, ícone diferente
    { key: 'letter', icon: <FaEnvelope />, label: 'Carta' },
    // { key: 'quiz', icon: <FaQuestion />, label: 'Quiz' }, // desativado
    { key: 'future', icon: <FaClock />, label: 'Futuro' },
    { key: 'surprise', icon: <FaGift />, label: 'Surpresa' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Navegação lateral */}
      <nav className="fixed left-0 top-0 h-full w-16 bg-pink-100 shadow-lg flex flex-col items-center py-4 space-y-4 z-10">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setCurrentSection(item.key)}
            className={`p-3 rounded-full transition-all duration-300 ${
              currentSection === item.key ? 'bg-pink-500 text-white glow' : 'text-pink-600 hover:bg-pink-200'
            }`}
            title={item.label}
          >
            {item.icon}
          </button>
        ))}
      </nav>

      {/* Conteúdo principal */}
      <div className="ml-16 flex-1 flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-4xl"
          >
            {sections[currentSection]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
