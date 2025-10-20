import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';

function Timeline({ onNext }) {
  const years = [
   { 
    year: 2021, 
    title: 'O Começo', 
    desc: 'Em outubro, nossos caminhos se cruzaram e começou a nossa história, cheia de sorrisos e descobertas.', 
    icon: <FaCalendarAlt /> 
  },
  { 
    year: 2022, 
    title: 'Primeiras Aventuras', 
    desc: 'Exploramos juntos novos lugares, rimos de bobagens e fortalecemos nossa conexão a cada dia.', 
    icon: <FaCalendarAlt /> 
  },
  { 
    year: 2023, 
    title: 'Crescendo Juntos', 
    desc: 'Entre desafios e conquistas, aprendemos mais sobre nós e sobre o que significa amar de verdade.', 
    icon: <FaCalendarAlt /> 
  },
  { 
    year: 2024, 
    title: 'Momentos Inesquecíveis', 
    desc: 'Cada viagem, cada abraço e cada risada tornaram-se memórias que vamos guardar para sempre.', 
    icon: <FaCalendarAlt /> 
  },
  { 
    year: 2025, 
    title: 'Hoje e Sempre', 
    desc: 'O amor continua crescendo, e cada dia juntos é um novo capítulo da nossa história.', 
    icon: <FaCalendarAlt /> 
  },
  { 
    year: 2026, 
    title: 'O que sera? ', 
    desc: '???', 
    icon: <FaCalendarAlt /> 
  },



  ];

  return (
    <div className="w-full">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl md:text-4xl font-bold text-center mb-8 text-pink-600"
      >
        Nossa Linha do Tempo
      </motion.h2>
      <div className="space-y-6">
        {years.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-gradient-to-r from-white to-pink-50 p-6 rounded-xl shadow-lg border-l-4 border-pink-500 hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="flex items-center mb-2">
              {item.icon}
              <h3 className="text-xl font-semibold text-gold-600 ml-2">{item.year}: {item.title}</h3>
            </div>
            <p className="text-gray-700">{item.desc}</p>
          </motion.div>
        ))}
      </div>
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={onNext}
        className="mt-8 bg-gradient-to-r from-pink-600 to-pink-800 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition duration-300"
      >
        Continuar 
      </motion.button>
    </div>
  );
}

export default Timeline;