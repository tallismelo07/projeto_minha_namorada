import { useState } from 'react';
import { motion } from 'framer-motion'; // Para animações (se já instalado)
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'; // Ícones para botões (se já instalado)

// Importe suas imagens otimizadas aqui (adicione quantas quiser)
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
    { type: 'image', src: foto1, caption: 'Nossas saidas juntos, como momemoramos ne.' },
    { type: 'video', src: video1, caption: 'Brincando de massinha, eu nao me espresso muito mais amei tudo que nois fizemos mesmo sendo dificiel.' },
    { type: 'image', src: foto2, caption: 'Voce e meu pe que anda junto com o seu na minha cara por conta de carinho. Amo fazer carinho em voce. ' },
    { type: 'video', src: video2, caption: 'Eu com minha cara de homem seguranda, sempre tentando tirar seu sorriso. Voce sempre linda, oooo muie linda.' },
    { type: 'image', src: foto3, caption: 'Voce linda como sempre. Linda como amarei para o resto da minha vida. ' },
    { type: 'image', src: foto4, caption: 'Essa aqui mais perfeita por isso te amo ❤️ ' },
    { type: 'image', src: foto5, caption: 'Me sinti como old money com voce, ricos de amor mais pobres de grana. Normal mais isso e amor. ' },
    { type: 'image', src: foto6, caption: 'Famoso pre historia. Nosso inicio de ir para praias, cidades grandes. Amo viajar com voce vejo nois em um chale. ' },
    { type: 'image', src: foto7, caption: 'Voce e meu peito, sendo que eu amo mais o seu 😉' },
    { type: 'image', src: foto8, caption: 'Mais uma praia, mais uma historia, mais um conto ne. Mais uma aventura contigo. Sempre vou amar isso.' },
    { type: 'image', src: foto9, caption: 'Essa aqui so nois mesmo viu. ' },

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
            key={currentIndex} // Força re-render para animação
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={items[currentIndex].src}
            alt="Memória"
            className="w-full h-75 object-cover rounded-lg shadow-md mx-auto"
            loading="lazy" // Carrega só quando necessário (performance)
          />
        ) : (
          <video controls className="w-full h-64 rounded-lg shadow-md">
            <source src={items[currentIndex].src} type="video/mp4" />
          </video>
        )}
        <p className="mt-2 text-gray-700">{items[currentIndex].caption}</p>
      </div>
      <div className="flex justify-between  mt-10 items-center">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 transition duration-300"
        >
          <FaChevronLeft />
          <span>Anterior</span>
        </motion.button>
        <motion.div
          className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-2 rounded-full flex items-center space-x-2 transition duration-300"
        >
          <span>Eu te amo</span>
        </motion.div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 transition duration-300"
        >
          <span>Próximo</span>
          <FaChevronRight />
        </motion.button>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={onNext}
        className="mt-8 bg-gradient-to-r from-pink-500 to-gold-500 hover:from-pink-600 hover:to-gold-600 text-white px-6 py-3 rounded-full transition duration-300 glow"
      >
        Próximo
      </motion.button>
    </motion.div>
  );
}

export default Gallery;
