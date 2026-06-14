import { Estudiante, Curso, Catedratico, Inscripcion } from '../types';
import { EstudiantesLinkedList } from '../services/dataStructures/EstudiantesLinkedList';
import { HistorialInscripcionesDLL } from '../services/dataStructures/HistorialInscripcionesDLL';
import { CoursesBST } from '../services/dataStructures/CoursesBST';
import { CoursesAVL } from '../services/dataStructures/CoursesAVL';
import { CatedraticosHashTable } from '../services/dataStructures/CatedraticosHashTable';
import { AcademicGraph } from '../services/dataStructures/AcademicGraph';
import fs from 'fs/promises';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'src/data/db.json');

// Bootstrapping initial data to make the experience instantly rich and interactive
const defaultStudents: Estudiante[] = [
  {
    carnet: "2023-0101",
    nombre: "María Mercedes Mendoza",
    correo: "maria.mercedes@uniregional.edu",
    historial: [
      { codigoCurso: "MA-102", nombreCurso: "Matemática Discreta", semestre: 1, nota: 78 },
      { codigoCurso: "PRG-201", nombreCurso: "Programación Avanzada", semestre: 2, nota: 85 }
    ]
  },
  {
    carnet: "2023-0102",
    nombre: "Carlos Eduardo Gómez",
    correo: "carlos.gomez@uniregional.edu",
    historial: [
      { codigoCurso: "MA-102", nombreCurso: "Matemática Discreta", semestre: 1, nota: 90 }
    ]
  },
  {
    carnet: "2023-0103",
    nombre: "Sofía Alejandra López",
    correo: "sofia.lopez@uniregional.edu",
    historial: []
  }
];

const defaultCourses: Curso[] = [
  { codigo: "MA-102", nombre: "Matemática Discreta", creditos: 3, catedraticoAsignado: "CAT-03", horario: "Ma-Ju 07:00-09:00", cupoMaximo: 40 },
  { codigo: "PRG-201", nombre: "Programación Avanzada", creditos: 5, catedraticoAsignado: "CAT-01", horario: "Ma-Ju 09:00-11:00", cupoMaximo: 30 },
  { codigo: "ED-101", nombre: "Estructura de Datos", creditos: 4, catedraticoAsignado: "CAT-01", horario: "Lu-Mi 07:00-09:00", cupoMaximo: 35 },
  { codigo: "DB-301", nombre: "Bases de Datos", creditos: 4, catedraticoAsignado: "CAT-02", horario: "Vi 14:00-18:00", cupoMaximo: 45 }
];

const defaultCatedraticos: Catedratico[] = [
  { codigo: "CAT-01", nombre: "Alan", apellido: "Turing", especialidad: "Sistemas & Compilación", correo: "alan@uniregional.edu", cursosAsignados: ["ED-101", "PRG-201"] },
  { codigo: "CAT-02", nombre: "Grace", apellido: "Hopper", especialidad: "Bases de Datos", correo: "grace@uniregional.edu", cursosAsignados: ["DB-301"] },
  { codigo: "CAT-03", nombre: "Donald", apellido: "Knuth", especialidad: "Matematica Electoral", correo: "donald@uniregional.edu", cursosAsignados: ["MA-102"] }
];

const defaultEdges = [
  { from: "MA-102", to: "ED-101" },
  { from: "PRG-201", to: "ED-101" },
  { from: "ED-101", to: "DB-301" }
];

class AppController {
  private list: EstudiantesLinkedList;
  private bst: CoursesBST;
  private avl: CoursesAVL;
  private hash: CatedraticosHashTable;
  private graph: AcademicGraph;

  constructor() {
    this.list = new EstudiantesLinkedList();
    this.bst = new CoursesBST();
    this.avl = new CoursesAVL();
    this.hash = new CatedraticosHashTable(11);
    this.graph = new AcademicGraph();
    this.loadData();
  }

  private async loadData() {
    try {
      const data = await fs.readFile(DATA_PATH, 'utf-8');
      const payload = JSON.parse(data);

      const students = payload.students || defaultStudents;
      const courses = payload.courses || defaultCourses;
      const catedraticos = payload.catedraticos || defaultCatedraticos;
      const edges = payload.edges || defaultEdges;

      this.list.fromArray(students);
      this.bst.fromArray(courses);
      this.avl.fromArray(courses);
      this.hash.fromArray(catedraticos);
      this.graph.fromArray(courses, edges);

    } catch (e) {
      console.log('No database found, loading defaults and bootsrapping database...');
      this.list.fromArray(defaultStudents);
      this.bst.fromArray(defaultCourses);
      this.avl.fromArray(defaultCourses);
      this.hash.fromArray(defaultCatedraticos);
      this.graph.fromArray(defaultCourses, defaultEdges);
      await this.saveData();
    }
  }

  private async saveData() {
    const payload = {
      students: this.list.listarTodos(),
      courses: this.avl.inOrder(),
      catedraticos: this.hash.getAll(),
      edges: this.graph.getEdges()
    };
    await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
    await fs.writeFile(DATA_PATH, JSON.stringify(payload, null, 2));
  }

  // ==========================================
  // --- STUDENTS & INSCRIPCIONES (FASE 1) ---
  // ==========================================

  getEstudiantes = (req: any, res: any) => {
    res.json(this.list.listarTodos());
  }

  getEstudiante = (req: any, res: any) => {
    const student = this.list.buscarPorCarnet(req.params.carnet);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
    res.json(student);
  }

  insertEstudiante = async (req: any, res: any) => {
    const { carnet, nombre, correo } = req.body;
    if (!carnet || !nombre || !correo) return res.status(400).json({ message: 'Datos incompletos' });
    
    if (this.list.buscarPorCarnet(carnet)) {
      return res.status(409).json({ message: 'El carnet ya existe' });
    }

    const newStudent: Estudiante = { carnet, nombre, correo, historial: [] };
    this.list.insertarAlFinal(newStudent);
    await this.saveData();
    res.status(201).json(newStudent);
  }

  insertEstudiantePosicion = async (req: any, res: any) => {
    const { estudiante, posicion } = req.body;
    if (this.list.insertarEnPosicion(estudiante, posicion)) {
      await this.saveData();
      res.status(201).json(estudiante);
    } else {
      res.status(400).json({ message: 'Posición inválida o duplicado' });
    }
  }

  updateEstudiante = async (req: any, res: any) => {
    const { carnet } = req.params;
    const student = this.list.buscarPorCarnet(carnet);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
    
    Object.assign(student, req.body);
    await this.saveData();
    res.json(student);
  }

  deleteEstudiante = async (req: any, res: any) => {
    const removed = this.list.eliminarPorCarnet(req.params.carnet);
    if (!removed) return res.status(404).json({ message: 'Estudiante no encontrado' });
    await this.saveData();
    res.json(removed);
  }

  invertirLista = async (req: any, res: any) => {
    this.list.invertir();
    await this.saveData();
    res.json({ message: 'Lista invertida' });
  }

  getHistorial = (req: any, res: any) => {
    const student = this.list.buscarPorCarnet(req.params.carnet);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
    
    const dll = new HistorialInscripcionesDLL();
    dll.fromArray(student.historial);
    res.json(dll.recorrerAdelante());
  }

  addInscripcion = async (req: any, res: any) => {
    const student = this.list.buscarPorCarnet(req.params.carnet);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
    
    const dll = new HistorialInscripcionesDLL();
    dll.fromArray(student.historial);
    dll.insertarAlFinal(req.body);
    
    student.historial = dll.recorrerAdelante();
    await this.saveData();
    res.status(201).json(req.body);
  }

  deleteInscripcion = async (req: any, res: any) => {
    const student = this.list.buscarPorCarnet(req.params.carnet);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
    
    const dll = new HistorialInscripcionesDLL();
    dll.fromArray(student.historial);
    const removed = dll.eliminarPorCodigoCurso(req.params.codigoCurso);
    
    if (!removed) return res.status(404).json({ message: 'Curso no encontrado en historial' });
    
    student.historial = dll.recorrerAdelante();
    await this.saveData();
    res.json(removed);
  }

  getHistorialOrdenado = (req: any, res: any) => {
    const student = this.list.buscarPorCarnet(req.params.carnet);
    if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
    
    const dll = new HistorialInscripcionesDLL();
    dll.fromArray(student.historial);
    dll.ordenarPorSemestre();
    res.json(dll.recorrerAdelante());
  }

  // ==========================================
  // --- CURSOS (FASE 2) BST & AVL ---
  // ==========================================

  getCursos = (req: any, res: any) => {
    res.json(this.avl.inOrder());
  }

  getCursosInOrden = (req: any, res: any) => {
    res.json(this.bst.inOrder());
  }

  getCursosPreOrden = (req: any, res: any) => {
    res.json(this.bst.preOrder());
  }

  getCursosPostOrden = (req: any, res: any) => {
    res.json(this.bst.postOrder());
  }

  getAVLTree = (req: any, res: any) => {
    res.json(this.avl.getSerializedTree());
  }

  getMinMaxCursos = (req: any, res: any) => {
    res.json({
      min: this.bst.getMin(),
      max: this.bst.getMax()
    });
  }

  getTreeHeight = (req: any, res: any) => {
    res.json({ height: this.bst.getHeight() });
  }

  insertCurso = async (req: any, res: any) => {
    const curso: Curso = req.body;
    if (!curso.codigo || !curso.nombre) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }
    if (this.bst.search(curso.codigo)) {
      return res.status(409).json({ message: 'El curso ya existe' });
    }

    this.bst.insert(curso);
    this.avl.insert(curso);
    this.graph.addVertex(curso); // Keep graph in sync

    await this.saveData();
    res.status(201).json(curso);
  }

  deleteCurso = async (req: any, res: any) => {
    const { codigo } = req.params;
    const deleted = this.bst.delete(codigo);
    this.avl.delete(codigo);
    this.graph.removeVertex(codigo);

    if (!deleted) {
      return res.status(404).json({ message: 'Curso no encontrado' });
    }

    await this.saveData();
    res.json(deleted);
  }

  buscarCurso = (req: any, res: any) => {
    const curso = this.bst.search(req.params.codigo);
    if (!curso) return res.status(404).json({ message: 'Curso no encontrado' });
    res.json(curso);
  }

  // ==========================================
  // --- CATEDRATICOS (FASE 3) HASH ---
  // ==========================================

  getCatedraticos = (req: any, res: any) => {
    res.json(this.hash.getAll());
  }

  getCatedraticosVisual = (req: any, res: any) => {
    res.json(this.hash.getVisualizationStatus());
  }

  getCatedraticosStats = (req: any, res: any) => {
    res.json({
      size: this.hash.size,
      count: this.hash.count,
      collisions: this.hash.collisions,
      loadFactor: this.hash.getLoadFactor()
    });
  }

  insertCatedratico = async (req: any, res: any) => {
    const catedratico: Catedratico = req.body;
    if (!catedratico.codigo || !catedratico.nombre || !catedratico.apellido) {
      return res.status(400).json({ message: 'Campos incompletos' });
    }
    if (this.hash.search(catedratico.codigo)) {
      return res.status(409).json({ message: 'Ya existe un catedrático con este código' });
    }

    this.hash.insert(catedratico);
    await this.saveData();
    res.status(201).json(catedratico);
  }

  deleteCatedratico = async (req: any, res: any) => {
    const { codigo } = req.params;
    const success = this.hash.delete(codigo);
    if (!success) return res.status(404).json({ message: 'Catedrático no encontrado' });
    
    await this.saveData();
    res.json({ message: 'Catedrático eliminado con éxito' });
  }

  buscarCatedratico = (req: any, res: any) => {
    const prof = this.hash.search(req.params.codigo);
    if (!prof) return res.status(404).json({ message: 'Catedrático no encontrado' });
    res.json(prof);
  }

  updateHashConfig = async (req: any, res: any) => {
    const { hashMode, resolutionMode } = req.body;
    if (!hashMode || !resolutionMode) {
      return res.status(400).json({ message: 'Modos no especificados' });
    }
    this.hash.updateConfig(hashMode, resolutionMode);
    await this.saveData();
    res.json({
      message: 'Configuración rehasheada con éxito',
      stats: {
        size: this.hash.size,
        collisions: this.hash.collisions,
        loadFactor: this.hash.getLoadFactor()
      }
    });
  }

  // ==========================================
  // --- ACADEMIC PENSUM (FASE 4) GRAPH ---
  // ==========================================

  getGraphNodes = (req: any, res: any) => {
    res.json(this.avl.inOrder());
  }

  getGraphEdges = (req: any, res: any) => {
    res.json(this.graph.getEdges());
  }

  insertGraphEdge = async (req: any, res: any) => {
    const { from, to } = req.body;
    if (!from || !to) return res.status(400).json({ message: 'Origen y Destino requeridos' });

    this.graph.addEdge(from, to);
    await this.saveData();
    res.status(201).json({ from, to });
  }

  deleteGraphEdge = async (req: any, res: any) => {
    const { from, to } = req.params;
    this.graph.removeEdge(from, to);
    await this.saveData();
    res.json({ message: 'Relación de prerrequisito eliminada' });
  }

  getGraphBFS = (req: any, res: any) => {
    const order = this.graph.bfs(req.params.codigo);
    const details = order.map(code => this.graph.courses[code]).filter(Boolean);
    res.json(details);
  }

  getGraphDFS = (req: any, res: any) => {
    const order = this.graph.dfs(req.params.codigo);
    const details = order.map(code => this.graph.courses[code]).filter(Boolean);
    res.json(details);
  }

  detectCycles = (req: any, res: any) => {
    res.json({ hasCycle: this.graph.hasCycle() });
  }

  topologicalSort = (req: any, res: any) => {
    const sortedCodes = this.graph.topologicalSort();
    if (sortedCodes.length === 0) {
      return res.status(400).json({ message: 'No se puede ordenar topológicamente debido a ciclos en el pensum.' });
    }
    const details = sortedCodes.map(code => this.graph.courses[code]).filter(Boolean);
    res.json(details);
  }

  getShortestPath = (req: any, res: any) => {
    const { from, to } = req.params;
    const pathList = this.graph.getShortestPath(from, to);
    if (!pathList) return res.status(404).json({ message: 'No hay conexión o camino de prerrequisitos entre cursos.' });
    
    const details = pathList.map(code => this.graph.courses[code]).filter(Boolean);
    res.json(details);
  }

  getPrerequisitesDetails = (req: any, res: any) => {
    const { direct, indirect } = this.graph.getPrerequisites(req.params.codigo);
    const directDetails = direct.map(code => this.graph.courses[code]).filter(Boolean);
    const indirectDetails = indirect.map(code => this.graph.courses[code]).filter(Boolean);
    res.json({
      direct: directDetails,
      indirect: indirectDetails
    });
  }
}

export const appController = new AppController();
