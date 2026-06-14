import { Estudiante, SimpleNode } from '../../types';

export class EstudiantesLinkedList {
  head: SimpleNode | null = null;
  count: number = 0;

  insertarAlInicio(estudiante: Estudiante) {
    const newNode = new SimpleNode(estudiante);
    newNode.next = this.head;
    this.head = newNode;
    this.count++;
  }

  insertarAlFinal(estudiante: Estudiante) {
    const newNode = new SimpleNode(estudiante);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.count++;
  }

  insertarEnPosicion(estudiante: Estudiante, indice: number) {
    if (indice < 0 || indice > this.count) return false;
    if (indice === 0) {
      this.insertarAlInicio(estudiante);
      return true;
    }
    
    const newNode = new SimpleNode(estudiante);
    let current = this.head;
    let prev = null;
    let i = 0;

    while (i < indice && current) {
      prev = current;
      current = current.next;
      i++;
    }

    if (prev) {
      newNode.next = current;
      prev.next = newNode;
      this.count++;
      return true;
    }
    return false;
  }

  eliminarPorCarnet(carnet: string) {
    if (!this.head) return null;

    if (this.head.data.carnet === carnet) {
      const removed = this.head.data;
      this.head = this.head.next;
      this.count--;
      return removed;
    }

    let current = this.head;
    while (current.next && current.next.data.carnet !== carnet) {
      current = current.next;
    }

    if (current.next) {
      const removed = current.next.data;
      current.next = current.next.next;
      this.count--;
      return removed;
    }

    return null;
  }

  buscarPorCarnet(carnet: string) {
    let current = this.head;
    while (current) {
      if (current.data.carnet === carnet) return current.data;
      current = current.next;
    }
    return null;
  }

  listarTodos(): Estudiante[] {
    const result: Estudiante[] = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  tamaño() {
    return this.count;
  }

  invertir() {
    let prev = null;
    let current = this.head;
    let next = null;
    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
  }

  // Helper para persistencia
  fromArray(arr: Estudiante[]) {
    this.head = null;
    this.count = 0;
    arr.forEach(e => this.insertarAlFinal(e));
  }
}
