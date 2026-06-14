import { Curso, AVLNode } from '../../types';

export class CoursesAVL {
  root: AVLNode | null = null;

  private _height(node: AVLNode | null): number {
    return node ? node.height : 0;
  }

  private _getBalance(node: AVLNode | null): number {
    return node ? this._height(node.left) - this._height(node.right) : 0;
  }

  private _updateHeight(node: AVLNode) {
    node.height = 1 + Math.max(this._height(node.left), this._height(node.right));
  }

  private _rightRotate(y: AVLNode): AVLNode {
    const x = y.left!;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    this._updateHeight(y);
    this._updateHeight(x);

    return x;
  }

  private _leftRotate(x: AVLNode): AVLNode {
    const y = x.right!;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    this._updateHeight(x);
    this._updateHeight(y);

    return y;
  }

  insert(curso: Curso) {
    this.root = this._insert(this.root, curso);
  }

  private _insert(node: AVLNode | null, curso: Curso): AVLNode {
    if (!node) return new AVLNode(curso);

    if (curso.codigo < node.data.codigo) {
      node.left = this._insert(node.left, curso);
    } else if (curso.codigo > node.data.codigo) {
      node.right = this._insert(node.right, curso);
    } else {
      return node;
    }

    this._updateHeight(node);
    return this._balanceNode(node, curso.codigo);
  }

  private _balanceNode(node: AVLNode, key: string): AVLNode {
    const balance = this._getBalance(node);

    if (balance > 1 && node.left && key < node.left.data.codigo) {
      return this._rightRotate(node);
    }

    if (balance < -1 && node.right && key > node.right.data.codigo) {
      return this._leftRotate(node);
    }

    if (balance > 1 && node.left && key > node.left.data.codigo) {
      node.left = this._leftRotate(node.left);
      return this._rightRotate(node);
    }

    if (balance < -1 && node.right && key < node.right.data.codigo) {
      node.right = this._rightRotate(node.right);
      return this._leftRotate(node);
    }

    return node;
  }

  delete(codigo: string): { node: AVLNode | null, deleted: Curso | null } {
    const result = this._delete(this.root, codigo);
    this.root = result.node;
    return result;
  }

  private _delete(node: AVLNode | null, codigo: string): { node: AVLNode | null, deleted: Curso | null } {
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

      const temp = this._minValueNode(node.right);
      node.data = temp.data;
      const res = this._delete(node.right, temp.data.codigo);
      node.right = res.node;
    }

    if (!node) return { node: null, deleted };

    this._updateHeight(node);

    const balance = this._getBalance(node);

    if (balance > 1 && this._getBalance(node.left) >= 0) {
      return { node: this._rightRotate(node), deleted };
    }

    if (balance > 1 && this._getBalance(node.left) < 0) {
      node.left = this._leftRotate(node.left!);
      return { node: this._rightRotate(node), deleted };
    }

    if (balance < -1 && this._getBalance(node.right) <= 0) {
      return { node: this._leftRotate(node), deleted };
    }

    if (balance < -1 && this._getBalance(node.right) > 0) {
      node.right = this._rightRotate(node.right!);
      return { node: this._leftRotate(node), deleted };
    }

    return { node, deleted };
  }

  private _minValueNode(node: AVLNode): AVLNode {
    let current = node;
    while (current.left) {
      current = current.left;
    }
    return current;
  }

  search(codigo: string): Curso | null {
    return this._search(this.root, codigo);
  }

  private _search(node: AVLNode | null, codigo: string): Curso | null {
    if (!node) return null;
    if (node.data.codigo === codigo) return node.data;
    if (codigo < node.data.codigo) return this._search(node.left, codigo);
    return this._search(node.right, codigo);
  }

  getSerializedTree() {
    return this._serialize(this.root);
  }

  private _serialize(node: AVLNode | null): any {
    if (!node) return null;
    return {
      codigo: node.data.codigo,
      nombre: node.data.nombre,
      height: node.height,
      balanceFactor: this._getBalance(node),
      left: this._serialize(node.left),
      right: this._serialize(node.right)
    };
  }

  inOrder(): Curso[] {
    const list: Curso[] = [];
    this._inOrder(this.root, list);
    return list;
  }

  private _inOrder(node: AVLNode | null, list: Curso[]) {
    if (node) {
      this._inOrder(node.left, list);
      list.push(node.data);
      this._inOrder(node.right, list);
    }
  }

  fromArray(arr: Curso[]) {
    this.root = null;
    arr.forEach(c => this.insert(c));
  }
}
