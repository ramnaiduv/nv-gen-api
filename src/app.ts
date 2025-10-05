import express from 'express';
import cors from 'cors';
import newsRoutes from './routes';

const app = express();

app.use(cors());
app.use(express.json());

// Register API routes
app.use('/api/news', newsRoutes);

// Optional: health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).send('Server is healthy');
});

export default app;
