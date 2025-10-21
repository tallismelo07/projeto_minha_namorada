import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaHeart } from 'react-icons/fa';

import foto1 from "../assets/fotos/amor1.png";
import foto2 from "../assets/fotos/amor2.png";
import foto3 from "../assets/fotos/amor3.png";
import foto4 from "../assets/fotos/amor4.png";
import foto5 from "../assets/fotos/amor5.png";
import foto6 from "../assets/fotos/amor6.png";
import foto7 from "../assets/fotos/amor7.png";
import foto8 from "../assets/fotos/amor8.png";
import foto9 from "../assets/fotos/amor9.png";

import video1 from "../assets/videos/amor1.mp4";
import video2 from "../assets/videos/amor2.mp4";

function Gallery({ onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likes, setLikes] = useState(0);
  const [heartActive, setHeartActive] = useState(false);

  const items = [
    { type: 'image', src: foto1, caption: 'Nossas saídas juntos, como momemoramos né.' },
    { type: 'video', src: video1, caption: 'Brincando de massinha... mesmo sendo difícil, foi perfeito.' },
    { type: 'image', src: foto2, caption: 'Você é meu pé que anda junto com o seu... amo te fazer carinho.' },
    { type: 'video', src: video2, caption: 'Eu com cara de homem sério, tentando tirar seu sorriso. Linda demais.' },
    { type: 'image', src: foto3, caption: 'Linda como sempre. Te amarei pra sempre.' },
    { type: 'image', src: foto4, caption: 'Essa aqui... mais perfeita impossível ❤️' },
    { type: 'image', src: foto5, caption: 'Ricos de amor, pobres de grana. Isso é amor de verdade.' },
    { type: 'image', src: foto6, caption: 'Nosso início de viagens... amo estar contigo em qualquer lugar.' },
    { type: 'image', src: foto7, caption: 'Você é meu peito — e eu amo mais o seu 😉' },
    { type: 'image', src: foto8, caption: 'Mais uma praia, mais uma história, mais uma aventura contigo.' },
    { type: 'image', src: foto9, caption: 'Essa aqui só nós mesmo viu 😂' },
  ];

  const handleLike = () => {
    setLikes(likes + 1);
    setHeartActive(true);
    setTimeout(() => setHeartActive(false), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center w-full min-h-screen text-center px-4"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-pink-600">Galeria de Memórias</h2>

      <div className="mb-4 w-full flex flex-col items-center justify-center">
        {items[currentIndex].type === 'image' ? (
          <motion.img
            key={currentIndex}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={items[currentIndex].src}
            alt="Memória"
            className="max-h-[400px] md:max-h-[500px] w-auto mx-auto rounded-2xl shadow-lg object-contain"
            loading="lazy"
          />
        ) : (
          <video
            controls
            className="max-h-[400px] md:max-h-[500px] w-auto mx-auto rounded-2xl shadow-lg object-contain"
          >
            <source src={items[currentIndex].src} type="video/mp4" />
          </video>
        )}
        <p className="mt-4 text-gray-700">{items[currentIndex].caption}</p>
      </div>

      {/* Botões um abaixo do outro */}
      <div className="flex flex-col items-center space-y-4 mt-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))}
          className="bg-gradient-to-r from-pink-500 to-pink-700 text-white px-6 py-2 rounded-full flex items-center justify-center space-x-2 shadow-lg hover:opacity-90 transition duration-300 w-48"
        >
          <FaChevronLeft />
          <span>Anterior</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))}
          className="bg-gradient-to-r from-pink-500 to-pink-700 text-white px-6 py-2 rounded-full flex items-center justify-center space-x-2 shadow-lg hover:opacity-90 transition duration-300 w-48"
        >
          <span>Próximo</span>
          <FaChevronRight />
        </motion.button>

      <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={handleLike}
            className="relative bg-gradient-to-r from-pink-600 to-pink-800 text-white px-2 py-2 rounded-full font-semibold shadow-lg hover:opacity-90 transition duration-300 w-40 flex items-center justify-center space-x-2"
          >
            <span>Eu te amo</span>
            <FaHeart className="text-red-400" />
          </motion.button>
        </div>

          {/* Animação de corações */}
          {heartActive && (
            <motion.div
              className="absolute inset-0 flex justify-center items-center pointer-events-none"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: -100 }}
              transition={{ duration: 1 }}
            >
              <FaHeart className="text-red-500 text-6xl drop-shadow-lg" />
            </motion.div>
          )}


      {/* Botão Continuar */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={onNext}
        className="mt-10 bg-gradient-to-r from-pink-600 to-pink-800 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition duration-300"
      >
        Continuar
      </motion.button>
    </motion.div>
  );
}

export default Gallery;
