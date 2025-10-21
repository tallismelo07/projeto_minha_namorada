import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaStar, FaPlus, FaUpload, FaTimes, FaTrash } from 'react-icons/fa';

const API_URL = 'http://localhost:5000';

function SocialGallery() {
  const [posts, setPosts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newImage, setNewImage] = useState(null);
  const [newDescription, setNewDescription] = useState('');
  const [newAuthor, setNewAuthor] = useState('Yasmin');
  const [toast, setToast] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get(`${API_URL}/posts`);
    setPosts(res.data);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAddPost = async () => {
    if (!newImage || !newDescription.trim() || !newAuthor) {
      showToast('Preencha todos os campos!');
      return;
    }

    const formData = new FormData();
    formData.append('author', newAuthor);
    formData.append('description', newDescription);
    formData.append('image', newImage);

    await axios.post(`${API_URL}/posts`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });

    fetchPosts();
    setNewImage(null);
    setNewDescription('');
    setIsModalOpen(false);
    showToast('Foto adicionada!');
  };

  const handleFileChange = (e) => {
    setNewImage(e.target.files[0]);
  };

  const handleLike = async (id) => {
    await axios.put(`${API_URL}/posts/${id}/like`);
    fetchPosts();
  };

  const handleFavorite = async (id) => {
    await axios.put(`${API_URL}/posts/${id}/favorite`);
    fetchPosts();
  };

  const handleAddToMemory = async (id) => {
    await axios.put(`${API_URL}/posts/${id}/memory`);
    fetchPosts();
    showToast('Adicionado à Galeria de Memórias');
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/posts/${id}`);
    fetchPosts();
    setDeleteConfirm(null);
    setSelectedPost(null);
    showToast('Foto removida!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-pink-50 p-4 relative">
      <motion.h1 className="text-4xl md:text-5xl font-bold text-center text-pink-600 mb-8">
        Galeria do Casal ❤️
      </motion.h1>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {posts.map(post => (
          <motion.div key={post._id} className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-pink-200 aspect-square relative">
            <img src={post.imageUrl} alt={post.description} className="w-full h-full object-cover cursor-pointer" onClick={() => setSelectedPost(post)} />
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 flex flex-col justify-between p-4 transition-opacity">
              <div className="text-white text-sm">{post.description}</div>
              <div className="flex justify-around items-center">
                <button onClick={() => handleLike(post._id)} className="flex flex-col items-center text-white">
                  <FaHeart /> {post.likes}
                </button>
                <button onClick={() => handleFavorite(post._id)} className={`flex flex-col items-center ${post.favorited ? 'text-yellow-400' : 'text-white'}`}>
                  <FaStar />
                </button>
                <button onClick={() => handleAddToMemory(post._id)} className="flex flex-col items-center text-white">
                  <FaPlus />
                </button>
                <button onClick={() => setDeleteConfirm(post._id)} className="flex flex-col items-center text-red-400">
                  <FaTrash />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Add */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setIsModalOpen(false)}>
            <motion.div className="bg-white p-6 rounded-3xl shadow-xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-pink-600">Adicionar Nova Foto</h2>
                <button onClick={() => setIsModalOpen(false)}><FaTimes /></button>
              </div>
              <select value={newAuthor} onChange={e => setNewAuthor(e.target.value)} className="w-full mb-4 p-2 border rounded">
                <option value="Tallis">Tallis</option>
                <option value="Yasmin">Yasmin</option>
              </select>
              <input type="file" onChange={handleFileChange} className="mb-4" />
              <textarea placeholder="Descrição..." value={newDescription} onChange={e => setNewDescription(e.target.value)} className="w-full mb-4 p-2 border rounded" />
              <button onClick={handleAddPost} className="w-full bg-pink-500 text-white p-2 rounded">Adicionar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Delete */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setDeleteConfirm(null)}>
            <motion.div className="bg-white p-6 rounded-xl" onClick={e => e.stopPropagation()}>
              <h3>Tem certeza que quer apagar?</h3>
              <div className="flex justify-around mt-4">
                <button onClick={() => handleDelete(deleteConfirm)} className="bg-red-500 text-white px-4 py-2 rounded">Apagar</button>
                <button onClick={() => setDeleteConfirm(null)} className="bg-gray-300 px-4 py-2 rounded">Cancelar</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50" onClick={() => setSelectedPost(null)}>
            <motion.div className="bg-white p-4 rounded-xl max-w-3xl w-full" onClick={e => e.stopPropagation()}>
              <h3 className="text-pink-600 font-bold">{selectedPost.author}</h3>
              <img src={selectedPost.imageUrl} alt={selectedPost.description} className="w-full my-2" />
              <p>{selectedPost.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      {toast && <div className="fixed bottom-4 right-4 bg-pink-500 text-white px-4 py-2 rounded">{toast}</div>}
    </div>
  );
}

export default SocialGallery;
