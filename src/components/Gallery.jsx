import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl text-center"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-pink-600">Galeria de Memórias</h2>

      <div className="mb-4">
        {items[currentIndex].type === 'image' ? (
          <motion.img
            key={currentIndex}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={items[currentIndex].src}
            alt="Memória"
            className="w-full h-75 object-cover rounded-lg shadow-md mx-auto"
            loading="lazy"
          />
        ) : (
          <video controls className="w-full h-64 rounded-lg shadow-md">
            <source src={items[currentIndex].src} type="video/mp4" />
          </video>
        )}
        <p className="mt-2 text-gray-700">{items[currentIndex].caption}</p>
      </div>

      {/* Botões coloridos sólidos */}
      <div className="flex justify-between mt-10 items-center">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))}
          className="bg-gradient-to-r from-pink-500 to-pink-700 text-white px-5 py-2 rounded-full flex items-center space-x-2 shadow-lg hover:opacity-90 transition duration-300"
        >
          <FaChevronLeft />
          <span>Anterior</span>
        </motion.button>

        <motion.div
          className="bg-gradient-to-r from-pink-500 to-pink-700 text-white px-10 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition duration-300"
        >
          <span>Eu te amo 💖</span>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))}
          className="bg-gradient-to-r from-pink-500 to-pink-700 text-white px-5 py-2 rounded-full flex items-center space-x-2 shadow-lg hover:opacity-90 transition duration-300"
        >
          <span>Próximo</span>
          <FaChevronRight />
        </motion.button>
      </div>

      {/* Botão Continuar */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={onNext}
        className="mt-8 bg-gradient-to-r from-pink-600 to-pink-800 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition duration-300"
      >
        Continuar
      </motion.button>
    </motion.div>
  );
}

export default Gallery;
