import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante, Curso, Catedratico, Inscripcion, GraphEdge } from '../models/types';

const API = '/api/estudiantes';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // === ESTUDIANTES ===
  getEstudiantes() { return this.http.get<Estudiante[]>(API); }
  getEstudiante(carnet: string) { return this.http.get<Estudiante>(`${API}/${carnet}`); }
  createEstudiante(d: { carnet: string; nombre: string; correo: string }) { return this.http.post<Estudiante>(API, d); }
  deleteEstudiante(carnet: string) { return this.http.delete<Estudiante>(`${API}/${carnet}`); }
  invertirLista() { return this.http.post<any>(`${API}/invertir`, {}); }

  // === HISTORIAL ===
  getHistorial(carnet: string) { return this.http.get<Inscripcion[]>(`${API}/${carnet}/historial`); }
  addInscripcion(carnet: string, d: Inscripcion) { return this.http.post<Inscripcion>(`${API}/${carnet}/historial`, d); }
  deleteInscripcion(carnet: string, codigo: string) { return this.http.delete<any>(`${API}/${carnet}/historial/${codigo}`); }
  getHistorialOrdenado(carnet: string) { return this.http.get<Inscripcion[]>(`${API}/${carnet}/historial/ordenado`); }

  // === CURSOS ===
  getCursos() { return this.http.get<Curso[]>(`${API}/config/cursos`); }
  getCursosTraversal(type: string) { return this.http.get<Curso[]>(`${API}/config/cursos/${type}`); }
  getAVLTree() { return this.http.get<any>(`${API}/config/cursos/avl-tree`); }
  getMinMaxCursos() { return this.http.get<{ min: Curso | null; max: Curso | null }>(`${API}/config/cursos/min-max`); }
  createCurso(d: Curso) { return this.http.post<Curso>(`${API}/config/cursos`, d); }
  deleteCurso(codigo: string) { return this.http.delete<any>(`${API}/config/cursos/${codigo}`); }

  // === CATEDRATICOS ===
  getCatedraticos() { return this.http.get<Catedratico[]>(`${API}/config/catedraticos`); }
  getCatedraticosVisual() { return this.http.get<any[]>(`${API}/config/catedraticos/visual`); }
  getCatedraticosStats() { return this.http.get<any>(`${API}/config/catedraticos/stats`); }
  createCatedratico(d: Catedratico) { return this.http.post<Catedratico>(`${API}/config/catedraticos`, d); }
  deleteCatedratico(codigo: string) { return this.http.delete<any>(`${API}/config/catedraticos/${codigo}`); }
  buscarCatedratico(codigo: string) { return this.http.get<Catedratico>(`${API}/config/catedraticos/${codigo}`); }
  updateHashConfig(d: { hashMode: string; resolutionMode: string }) { return this.http.post<any>(`${API}/config/catedraticos/config`, d); }

  // === GRAFO ===
  getGraphNodes() { return this.http.get<Curso[]>(`${API}/config/pensum/nodes`); }
  getGraphEdges() { return this.http.get<GraphEdge[]>(`${API}/config/pensum/edges`); }
  addEdge(d: GraphEdge) { return this.http.post<any>(`${API}/config/pensum/edges`, d); }
  deleteEdge(from: string, to: string) { return this.http.delete<any>(`${API}/config/pensum/edges/${from}/${to}`); }
  getBFS(codigo: string) { return this.http.get<Curso[]>(`${API}/config/pensum/bfs/${codigo}`); }
  getDFS(codigo: string) { return this.http.get<Curso[]>(`${API}/config/pensum/dfs/${codigo}`); }
  detectCycles() { return this.http.get<boolean>(`${API}/config/pensum/detect-cycles`); }
  topologicalSort() { return this.http.get<Curso[]>(`${API}/config/pensum/topological-sort`); }
  shortestPath(from: string, to: string) { return this.http.get<Curso[]>(`${API}/config/pensum/shortest-path/${from}/${to}`); }
  getPrerequisites(codigo: string) { return this.http.get<{ direct: Curso[]; indirect: Curso[] }>(`${API}/config/pensum/${codigo}/prerequisites`); }
}
