import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

function Header({ onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      className="text-center bg-white bg-opacity-80 p-8 rounded-2xl shadow-2xl float"
    >
      <FaHeart className="text-6xl text-pink-500 mx-auto mb-4 animate-pulse" />
      <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4">
        Bem-vinda ao nosso amor, Meu amor / Minha princesa! 💖
      </h1>
      <p className="text-lg md:text-xl text-gray-700 mb-8">
        Foram 4 anos de amor — ou 1.460 dias, 35.040 horas, 2.102.400 minutos, 126.144.000 segundos compartilhando o mesmo coração.
      </p>
      <p className="text-lg md:text-xl text-gray-700 mb-8">
        Você é meu sorriso sem motivo, meu abraço sem razão, meu porto seguro em qualquer tempestade. Ao seu lado, tudo ganha cor, e cada momento se transforma em lembrança que quero guardar para sempre.
      </p>
      <button
        onClick={onNext}
        className="bg-gradient-to-r from-pink-500 to-gold-600 hover:from-pink-600 hover:to-gold-600 text-gray-700 px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-110 glow"
      >
        Entrar na nossa história 💌
      </button>
    </motion.div>
  );
}

export default Header;