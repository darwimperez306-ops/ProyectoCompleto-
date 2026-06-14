import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import estudiantesRouter from './src/routes/estudiantes';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.use('/api/estudiantes', estudiantesRouter);
  app.get('/api/health', (_req: any, res: any) => res.json({ status: 'ok' }));

  // Serve Angular build
  const distPath = path.join(__dirname, 'frontend', 'dist', 'unitrack-angular', 'browser');
  app.use(express.static(distPath));
  app.get('*', (_req: any, res: any) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n✅ UniTrack Backend corriendo en http://localhost:${PORT}`);
    console.log('📌 Para desarrollo Angular: cd frontend && npm start\n');
  });
}

startServer();
