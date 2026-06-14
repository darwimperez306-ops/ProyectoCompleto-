export interface Inscripcion {
  codigoCurso: string;
  nombreCurso: string;
  semestre: number;
  nota: number;
}

export interface Estudiante {
  carnet: string;
  nombre: string;
  correo: string;
  historial: Inscripcion[];
}

export interface Curso {
  codigo: string;
  nombre: string;
  creditos: number;
  catedraticoAsignado: string;
  horario: string;
  cupoMaximo: number;
}

export interface Catedratico {
  codigo: string;
  nombre: string;
  apellido: string;
  especialidad: string;
  correo: string;
  cursosAsignados: string[];
}

export interface GraphEdge {
  from: string;
  to: string;
}

export type TabType = 'estudiantes' | 'cursos' | 'catedraticos' | 'grafo';
export type TreeMode = 'bst' | 'avl';
export type TraversalType = 'inorden' | 'preorden' | 'postorden';
