import { Router } from 'express';
import { appController } from '../controllers/AppController';

const router = Router();

// ==========================================
// --- ESTUDIANTES (FASE 1) ---
// ==========================================
router.get('/', appController.getEstudiantes);
router.get('/:carnet', appController.getEstudiante);
router.post('/', appController.insertEstudiante);
router.put('/:carnet', appController.updateEstudiante);
router.delete('/:carnet', appController.deleteEstudiante);
router.post('/insertar-en-posicion', appController.insertEstudiantePosicion);
router.post('/invertir', appController.invertirLista);

// --- HISTORIAL (FASE 1) ---
router.get('/:carnet/historial', appController.getHistorial);
router.post('/:carnet/historial', appController.addInscripcion);
router.delete('/:carnet/historial/:codigoCurso', appController.deleteInscripcion);
router.get('/:carnet/historial/ordenado', appController.getHistorialOrdenado);

// ==========================================
// --- CURSOS (FASE 2) ---
// ==========================================
router.get('/config/cursos', appController.getCursos);
router.get('/config/cursos/inorden', appController.getCursosInOrden);
router.get('/config/cursos/preorden', appController.getCursosPreOrden);
router.get('/config/cursos/postorden', appController.getCursosPostOrden);
router.get('/config/cursos/avl-tree', appController.getAVLTree);
router.get('/config/cursos/min-max', appController.getMinMaxCursos);
router.get('/config/cursos/height', appController.getTreeHeight);
router.post('/config/cursos', appController.insertCurso);
router.delete('/config/cursos/:codigo', appController.deleteCurso);
router.get('/config/cursos/:codigo', appController.buscarCurso);

// ==========================================
// --- CATEDRATICOS (FASE 3) ---
// ==========================================
router.get('/config/catedraticos', appController.getCatedraticos);
router.get('/config/catedraticos/visual', appController.getCatedraticosVisual);
router.get('/config/catedraticos/stats', appController.getCatedraticosStats);
router.post('/config/catedraticos', appController.insertCatedratico);
router.delete('/config/catedraticos/:codigo', appController.deleteCatedratico);
router.get('/config/catedraticos/:codigo', appController.buscarCatedratico);
router.post('/config/catedraticos/config', appController.updateHashConfig);

// ==========================================
// --- PENSUM - GRAPH (FASE 4) ---
// ==========================================
router.get('/config/pensum/nodes', appController.getGraphNodes);
router.get('/config/pensum/edges', appController.getGraphEdges);
router.post('/config/pensum/edges', appController.insertGraphEdge);
router.delete('/config/pensum/edges/:from/:to', appController.deleteGraphEdge);
router.get('/config/pensum/bfs/:codigo', appController.getGraphBFS);
router.get('/config/pensum/dfs/:codigo', appController.getGraphDFS);
router.get('/config/pensum/detect-cycles', appController.detectCycles);
router.get('/config/pensum/topological-sort', appController.topologicalSort);
router.get('/config/pensum/shortest-path/:from/:to', appController.getShortestPath);
router.get('/config/pensum/:codigo/prerequisites', appController.getPrerequisitesDetails);

export default router;
