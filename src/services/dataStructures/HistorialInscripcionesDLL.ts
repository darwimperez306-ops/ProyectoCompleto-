import { Inscripcion, DoubleNode } from '../../types';

export class HistorialInscripcionesDLL {
  head: DoubleNode | null = null;
  tail: DoubleNode | null = null;
  count: number = 0;

  insertarAlInicio(inscripcion: Inscripcion) {
    const newNode = new DoubleNode(inscripcion);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.count++;
  }

  insertarAlFinal(inscripcion: Inscripcion) {
    const newNode = new DoubleNode(inscripcion);
    if (!this.tail) {
      this.head = this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.count++;
  }

  eliminarPorCodigoCurso(codigo: string) {
    let current = this.head;
    while (current) {
      if (current.data.codigoCurso === codigo) {
        if (current.prev) current.prev.next = current.next;
        if (current.next) current.next.prev = current.prev;
        if (current === this.head) this.head = current.next;
        if (current === this.tail) this.tail = current.prev;
        this.count--;
        return current.data;
      }
      current = current.next;
    }
    return null;
  }

  buscarPorCurso(codigo: string) {
    let current = this.head;
    while (current) {
      if (current.data.codigoCurso === codigo) return current.data;
      current = current.next;
    }
    return null;
  }

  buscarPorSemestre(semestre: number): Inscripcion[] {
    const result: Inscripcion[] = [];
    let current = this.head;
    while (current) {
      if (current.data.semestre === semestre) result.push(current.data);
      current = current.next;
    }
    return result;
  }

  recorrerAdelante(): Inscripcion[] {
    const result: Inscripcion[] = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  recorrerAtras(): Inscripcion[] {
    const result: Inscripcion[] = [];
    let current = this.tail;
    while (current) {
      result.push(current.data);
      current = current.prev;
    }
    return result;
  }

  ordenarPorSemestre() {
    if (!this.head) return;
    let switched;
    do {
      switched = false;
      let current = this.head;
      while (current.next) {
        if (current.data.semestre > current.next.data.semestre) {
          const temp = current.data;
          current.data = current.next.data;
          current.next.data = temp;
          switched = true;
        }
        current = current.next;
      }
    } while (switched);
  }

  // Helper para persistencia
  fromArray(arr: Inscripcion[]) {
    this.head = this.tail = null;
    this.count = 0;
    arr.forEach(i => this.insertarAlFinal(i));
  }
}
