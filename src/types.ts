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

export class SimpleNode {
  data: Estudiante;
  next: SimpleNode | null = null;

  constructor(data: Estudiante) {
    this.data = data;
  }
}

export class DoubleNode {
  data: Inscripcion;
  next: DoubleNode | null = null;
  prev: DoubleNode | null = null;

  constructor(data: Inscripcion) {
    this.data = data;
  }
}

// --- FASE 2: CURSO & TREES ---
export interface Curso {
  codigo: string;
  nombre: string;
  creditos: number;
  catedraticoAsignado: string; // código de empleado
  horario: string;
  cupoMaximo: number;
}

export class BSTNode {
  data: Curso;
  left: BSTNode | null = null;
  right: BSTNode | null = null;

  constructor(data: Curso) {
    this.data = data;
  }
}

export class AVLNode {
  data: Curso;
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  height: number = 1;

  constructor(data: Curso) {
    this.data = data;
  }
}

// --- FASE 3: CATEDRATICO & HASH TABLE ---
export interface Catedratico {
  codigo: string;
  nombre: string;
  apellido: string;
  especialidad: string;
  correo: string;
  cursosAsignados: string[];
}

export class HashNode {
  key: string;
  value: Catedratico;
  next: HashNode | null = null;

  constructor(key: string, value: Catedratico) {
    this.key = key;
    this.value = value;
  }
}

export interface HashBucket {
  status: 'empty' | 'occupied' | 'deleted';
  key: string | null;
  value: Catedratico | null;
}
