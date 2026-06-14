import { Curso, BSTNode } from '../../types';

export class CoursesBST {
  root: BSTNode | null = null;

  insert(curso: Curso) {
    this.root = this._insert(this.root, curso);
  }

  private _insert(node: BSTNode | null, curso: Curso): BSTNode {
    if (!node) {
      return new BSTNode(curso);
    }
    if (curso.codigo < node.data.codigo) {
      node.left = this._insert(node.left, curso);
    } else if (curso.codigo > node.data.codigo) {
      node.right = this._insert(node.right, curso);
    }
    return node;
  }

  delete(codigo: string) {
    const result = this._delete(this.root, codigo);
    this.root = result.node;
    return result.deleted;
  }

  private _delete(node: BSTNode | null, codigo: string): { node: BSTNode | null, deleted: Curso | null } {
    if (!node) return { node: null, deleted: null };

    let deleted: Curso | null = null;

    if (codigo < node.data.codigo) {
      const res = this._delete(node.left, codigo);
      node.left = res.node;
      deleted = res.deleted;
    } else if (codigo > node.data.codigo) {
      const res = this._delete(node.right, codigo);
      node.right = res.node;
      deleted = res.deleted;
    } else {
      deleted = node.data;
      if (!node.left) {
        return { node: node.right, deleted };
      } else if (!node.right) {
        return { node: node.left, deleted };
      }

      const replacement = this._minValueNode(node.right);
      node.data = replacement.data;
      const res = this._delete(node.right, replacement.data.codigo);
      node.right = res.node;
    }

    return { node, deleted };
  }

  private _minValueNode(node: BSTNode): BSTNode {
    let current = node;
    while (current.left) {
      current = current.left;
    }
    return current;
  }

  private _maxValueNode(node: BSTNode): BSTNode {
    let current = node;
    while (current.right) {
      current = current.right;
    }
    return current;
  }

  search(codigo: string): Curso | null {
    return this._search(this.root, codigo);
  }

  private _search(node: BSTNode | null, codigo: string): Curso | null {
    if (!node) return null;
    if (node.data.codigo === codigo) return node.data;
    if (codigo < node.data.codigo) return this._search(node.left, codigo);
    return this._search(node.right, codigo);
  }

  getMin(): Curso | null {
    if (!this.root) return null;
    return this._minValueNode(this.root).data;
  }

  getMax(): Curso | null {
    if (!this.root) return null;
    return this._maxValueNode(this.root).data;
  }

  getHeight(): number {
    return this._getHeight(this.root);
  }

  private _getHeight(node: BSTNode | null): number {
    if (!node) return 0;
    return 1 + Math.max(this._getHeight(node.left), this._getHeight(node.right));
  }

  inOrder(): Curso[] {
    const list: Curso[] = [];
    this._inOrder(this.root, list);
    return list;
  }

  private _inOrder(node: BSTNode | null, list: Curso[]) {
    if (node) {
      this._inOrder(node.left, list);
      list.push(node.data);
      this._inOrder(node.right, list);
    }
  }

  preOrder(): Curso[] {
    const list: Curso[] = [];
    this._preOrder(this.root, list);
    return list;
  }

  private _preOrder(node: BSTNode | null, list: Curso[]) {
    if (node) {
      list.push(node.data);
      this._preOrder(node.left, list);
      this._preOrder(node.right, list);
    }
  }

  postOrder(): Curso[] {
    const list: Curso[] = [];
    this._postOrder(this.root, list);
    return list;
  }

  private _postOrder(node: BSTNode | null, list: Curso[]) {
    if (node) {
      this._postOrder(node.left, list);
      this._postOrder(node.right, list);
      list.push(node.data);
    }
  }

  fromArray(arr: Curso[]) {
    this.root = null;
    arr.forEach(c => this.insert(c));
  }
}
