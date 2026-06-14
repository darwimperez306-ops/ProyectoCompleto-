import { Catedratico, HashNode, HashBucket } from '../../types';

export class CatedraticosHashTable {
  size: number;
  count: number = 0;
  collisions: number = 0;
  hashMode: 'division' | 'djb2' = 'division';
  resolutionMode: 'chaining' | 'probing' = 'chaining';

  chainTable: (HashNode | null)[] = [];
  probingTable: HashBucket[] = [];

  constructor(size: number = 11) {
    this.size = this._getNearestPrime(size);
    this._initializeTables();
  }

  private _initializeTables() {
    this.chainTable = new Array(this.size).fill(null);
    this.probingTable = Array.from({ length: this.size }, () => ({
      status: 'empty',
      key: null,
      value: null
    }));
    this.count = 0;
    this.collisions = 0;
  }

  private _getNearestPrime(num: number): number {
    const isPrime = (n: number) => {
      if (n < 2) return false;
      for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
      }
      return true;
    };
    let prime = num;
    while (!isPrime(prime)) {
      prime++;
    }
    return prime;
  }

  private _hash(key: string): number {
    if (this.hashMode === 'division') {
      return this._hashDivision(key);
    } else {
      return this._hashDJB2(key);
    }
  }

  private _hashDivision(key: string): number {
    let sum = 0;
    for (let i = 0; i < key.length; i++) {
      sum += key.charCodeAt(i);
    }
    return sum % this.size;
  }

  private _hashDJB2(key: string): number {
    let hash = 5381;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 33) ^ key.charCodeAt(i);
    }
    return Math.abs(hash) % this.size;
  }

  updateConfig(hashMode: 'division' | 'djb2', resolutionMode: 'chaining' | 'probing') {
    const items = this.getAll();
    this.hashMode = hashMode;
    this.resolutionMode = resolutionMode;
    
    this._initializeTables();
    items.forEach(item => {
      this.insert(item);
    });
  }

  insert(value: Catedratico): boolean {
    const key = value.codigo;

    if (this.getLoadFactor() > 0.75) {
      this._resize(this.size * 2);
    }

    if (this.resolutionMode === 'chaining') {
      return this._insertChaining(key, value);
    } else {
      return this._insertProbing(key, value);
    }
  }

  private _insertChaining(key: string, value: Catedratico): boolean {
    const idx = this._hash(key);
    let current = this.chainTable[idx];

    if (current !== null) {
      this.collisions++;
    }

    let temp = current;
    while (temp) {
      if (temp.key === key) {
        temp.value = value;
        return true;
      }
      temp = temp.next;
    }

    const newNode = new HashNode(key, value);
    newNode.next = this.chainTable[idx];
    this.chainTable[idx] = newNode;
    this.count++;
    return true;
  }

  private _insertProbing(key: string, value: Catedratico): boolean {
    const baseIdx = this._hash(key);
    let idx = baseIdx;
    let firstDeletedIdx = -1;

    for (let i = 0; i < this.size; i++) {
      idx = (baseIdx + i) % this.size;
      const cell = this.probingTable[idx];

      if (cell.status === 'empty') {
        const destIdx = firstDeletedIdx !== -1 ? firstDeletedIdx : idx;
        this.probingTable[destIdx] = { status: 'occupied', key, value };
        this.count++;
        return true;
      }

      if (cell.status === 'deleted') {
        if (firstDeletedIdx === -1) firstDeletedIdx = idx;
      }

      if (cell.status === 'occupied') {
        if (cell.key === key) {
          cell.value = value;
          return true;
        }
        if (i > 0 && firstDeletedIdx === -1) {
          this.collisions++;
        }
      }
    }

    if (firstDeletedIdx !== -1) {
      this.probingTable[firstDeletedIdx] = { status: 'occupied', key, value };
      this.count++;
      return true;
    }

    return false;
  }

  search(key: string): Catedratico | null {
    if (this.resolutionMode === 'chaining') {
      const idx = this._hash(key);
      let current = this.chainTable[idx];
      while (current) {
        if (current.key === key) return current.value;
        current = current.next;
      }
    } else {
      const baseIdx = this._hash(key);
      for (let i = 0; i < this.size; i++) {
        const idx = (baseIdx + i) % this.size;
        const cell = this.probingTable[idx];
        if (cell.status === 'empty') return null;
        if (cell.status === 'occupied' && cell.key === key) return cell.value;
      }
    }
    return null;
  }

  delete(key: string): boolean {
    if (this.resolutionMode === 'chaining') {
      const idx = this._hash(key);
      let current = this.chainTable[idx];
      let prev: HashNode | null = null;

      while (current) {
        if (current.key === key) {
          if (prev) {
            prev.next = current.next;
          } else {
            this.chainTable[idx] = current.next;
          }
          this.count--;
          return true;
        }
        prev = current;
        current = current.next;
      }
    } else {
      const baseIdx = this._hash(key);
      for (let i = 0; i < this.size; i++) {
        const idx = (baseIdx + i) % this.size;
        const cell = this.probingTable[idx];
        if (cell.status === 'empty') return false;
        if (cell.status === 'occupied' && cell.key === key) {
          this.probingTable[idx] = { status: 'deleted', key: null, value: null };
          this.count--;
          return true;
        }
      }
    }
    return false;
  }

  getAll(): Catedratico[] {
    const list: Catedratico[] = [];
    if (this.resolutionMode === 'chaining') {
      this.chainTable.forEach(head => {
        let current = head;
        while (current) {
          list.push(current.value);
          current = current.next;
        }
      });
    } else {
      this.probingTable.forEach(cell => {
        if (cell.status === 'occupied' && cell.value) {
          list.push(cell.value);
        }
      });
    }
    return list;
  }

  getLoadFactor(): number {
    return this.count / this.size;
  }

  private _resize(newSize: number) {
    const oldItems = this.getAll();
    this.size = this._getNearestPrime(Math.floor(newSize));
    this._initializeTables();
    oldItems.forEach(item => this.insert(item));
  }

  getVisualizationStatus() {
    if (this.resolutionMode === 'chaining') {
      return this.chainTable.map((head, index) => {
        const chain: Catedratico[] = [];
        let curr = head;
        while (curr) {
          chain.push(curr.value);
          curr = curr.next;
        }
        return {
          index,
          status: chain.length > 0 ? 'occupied' : 'empty',
          chain
        };
      });
    } else {
      return this.probingTable.map((cell, index) => ({
        index,
        status: cell.status,
        key: cell.key,
        value: cell.value
      }));
    }
  }

  fromArray(arr: Catedratico[]) {
    this._initializeTables();
    arr.forEach(c => this.insert(c));
  }
}
