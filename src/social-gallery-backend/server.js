import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Config MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/coupleGallery', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schema
const postSchema = new mongoose.Schema({
  author: String,
  description: String,
  imageUrl: String,
  likes: { type: Number, default: 0 },
  favorited: { type: Boolean, default: false },
  isMemory: { type: Boolean, default: false },
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);

// Config multer pra upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Rotas
app.get('/posts', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

app.post('/posts', upload.single('image'), async (req, res) => {
  const { author, description } = req.body;
  const imageUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : '';
  const post = await Post.create({ author, description, imageUrl });
  res.json(post);
});

app.put('/posts/:id/like', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post não encontrado' });
  post.likes += 1;
  await post.save();
  res.json(post);
});

app.put('/posts/:id/favorite', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post não encontrado' });
  post.favorited = !post.favorited;
  await post.save();
  res.json(post);
});

app.put('/posts/:id/memory', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post não encontrado' });
  post.isMemory = true;
  await post.save();
  res.json(post);
});

app.delete('/posts/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Post deletado' });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
