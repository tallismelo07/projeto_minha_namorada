import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaStar, FaPlus, FaUpload, FaTimes, FaTrash } from 'react-icons/fa';

function SocialGallery() {
  const [posts, setPosts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newImage, setNewImage] = useState(null);
  const [newDescription, setNewDescription] = useState('');
  const [newAuthor, setNewAuthor] = useState('Yasmin');
  const [toast, setToast] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Carrega posts do localStorage
  useEffect(() => {
    const savedPosts = localStorage.getItem('couplePosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      const initialPosts = [
        {
          id: 1,
          author: 'Tallis',
          image: 'https://via.placeholder.com/400x300?text=Foto+1',
          description: 'Nosso primeiro jantar romântico.',
          likes: 5,
          favorited: false,
          isMemory: false,
        },
        {
          id: 2,
          author: 'Yasmin',
          image: 'https://via.placeholder.com/400x300?text=Foto+2',
          description: 'Uma viagem incrível juntos.',
          likes: 3,
          favorited: true,
          isMemory: false,
        },
      ];
      setPosts(initialPosts);
      localStorage.setItem('couplePosts', JSON.stringify(initialPosts));
    }
  }, []);

  // Salva posts no localStorage
  useEffect(() => {
    localStorage.setItem('couplePosts', JSON.stringify(posts));
  }, [posts]);

  // Funções de interação
  const handleLike = (id) => setPosts(posts.map(post => post.id === id ? { ...post, likes: post.likes + 1 } : post));
  const handleFavorite = (id) => setPosts(posts.map(post => post.id === id ? { ...post, favorited: !post.favorited } : post));
  const handleAddToMemory = (id) => {
    setPosts(posts.map(post => post.id === id ? { ...post, isMemory: true } : post));
    setToast('Adicionado à Galeria de Memórias');
    setTimeout(() => setToast(''), 3000);
  };
  const handleDelete = (id) => {
    setPosts(posts.filter(post => post.id !== id));
    setDeleteConfirm(null);
    setToast('Foto removida!');
    setTimeout(() => setToast(''), 3000);
  };

  // Adiciona nova foto sem limite
  const handleAddPost = () => {
    if (!newImage || !newDescription.trim() || !newAuthor) {
      setToast('Preencha todos os campos!');
      setTimeout(() => setToast(''), 3000);
      return;
    }

    const newPost = {
      id: Date.now(),
      author: newAuthor,
      image: newImage,
      description: newDescription.trim(),
      likes: 0,
      favorited: false,
      isMemory: false,
    };

    setPosts([newPost, ...posts]);
    setNewImage(null);
    setNewDescription('');
    setNewAuthor('Yasmin');
    setIsModalOpen(false);

    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = '';

    setToast('Foto adicionada com sucesso!');
    setTimeout(() => setToast(''), 3000);
  };

  // Upload de arquivo usando URL.createObjectURL (mais leve que base64)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setNewImage(objectUrl);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-pink-50 p-4 relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Ctext fill=\'%23e91e63\' font-size=\'20\'%3E❤️%3C/text%3E%3C/svg%3E")',
          }}
        ></div>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center text-pink-600 mb-8 relative z-10"
      >
        Galeria do Casal ❤️
      </motion.h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto relative z-10">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-pink-200 aspect-square relative"
          >
            <img src={post.image} alt={post.description} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
              <div className="text-white text-sm">{post.description}</div>
              <div className="flex justify-around items-center">
                <motion.button whileHover={{ scale: 1.2 }} onClick={() => handleLike(post.id)} className="flex flex-col items-center text-white">
                  <FaHeart className="text-xl" />
                  <span className="text-xs font-bold">{post.likes}</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.2 }} onClick={() => handleFavorite(post.id)} className={`flex flex-col items-center ${post.favorited ? 'text-yellow-400' : 'text-white'}`}>
                  <FaStar className="text-xl" />
                </motion.button>
                <motion.button whileHover={{ scale: 1.2 }} onClick={() => handleAddToMemory(post.id)} className="flex flex-col items-center text-white">
                  <FaPlus className="text-xl" />
                </motion.button>
                <motion.button whileHover={{ scale: 1.2 }} onClick={() => setDeleteConfirm(post.id)} className="flex flex-col items-center text-red-400">
                  <FaTrash className="text-xl" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {deleteConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setDeleteConfirm(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="bg-white p-6 rounded-3xl shadow-xl max-w-sm w-full mx-4" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-pink-600 mb-4">Tem certeza que quer apagar esta foto?</h3>
              <div className="flex justify-around">
                <button onClick={() => handleDelete(deleteConfirm)} className="bg-red-500 text-white px-4 py-2 rounded-xl">Apagar</button>
                <button onClick={() => setDeleteConfirm(null)} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-xl">Cancelar</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button whileHover={{ scale: 1.1 }} onClick={() => setIsModalOpen(true)} className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-500 to-pink-700 text-white p-4 rounded-full shadow-xl z-50">
        <FaPlus className="text-2xl" />
      </motion.button>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setIsModalOpen(false)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="bg-white p-6 rounded-3xl shadow-xl max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-pink-600">Adicionar Nova Foto</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700">
                  <FaTimes />
                </button>
              </div>
              <select value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)} className="w-full p-3 border border-pink-300 rounded-xl mb-4">
                <option value="Tallis">Tallis</option>
                <option value="Yasmin">Yasmin</option>
              </select>
              <input type="file" accept="image/*" onChange={handleFileChange} className="mb-4 w-full p-3 border border-pink-300 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100" />
              <textarea placeholder="Digite uma descrição romântica..." value={newDescription} onChange={(e) => setNewDescription(e.target.value)} className="w-full p-3 border border-pink-300 rounded-xl mb-4 resize-none" rows="3" />
              <motion.button whileHover={{ scale: 1.05 }} onClick={handleAddPost} disabled={!newImage || !newDescription.trim()} className="w-full bg-gradient-to-r from-pink-500 to-pink-700 text-white py-3 rounded-xl flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg">
                <FaUpload />
                <span>Adicionar Foto</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-4 right-4 bg-gradient-to-r from-pink-500 to-pink-700 text-white px-4 py-2 rounded-xl shadow-xl z-50">
          {toast}
        </motion.div>
      )}
    </div>
  );
}

export default SocialGallery;
