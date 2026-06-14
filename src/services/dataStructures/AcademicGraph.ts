import { Curso } from '../../types';

export class AcademicGraph {
  // adjList[u] contains courses that require u (i.e. if u -> v, u is prerequisite of v)
  adjList: { [cursoCodigo: string]: string[] } = {};
  
  // courses mapping for O(1) details
  courses: { [cursoCodigo: string]: Curso } = {};

  addVertex(course: Curso) {
    const code = course.codigo;
    this.courses[code] = course;
    if (!this.adjList[code]) {
      this.adjList[code] = [];
    }
  }

  removeVertex(code: string) {
    delete this.courses[code];
    delete this.adjList[code];
    // Remove as prerequisite from all other courses
    for (const u in this.adjList) {
      this.adjList[u] = this.adjList[u].filter(v => v !== code);
    }
  }

  addEdge(from: string, to: string) {
    if (this.courses[from] && this.courses[to]) {
      if (!this.adjList[from].includes(to)) {
        this.adjList[from].push(to);
      }
    }
  }

  removeEdge(from: string, to: string) {
    if (this.adjList[from]) {
      this.adjList[from] = this.adjList[from].filter(v => v !== to);
    }
  }

  // --- TRANSVERSALS ---
  
  // BFS: All courses unlocked directly and indirectly by starting course
  bfs(startCode: string): string[] {
    const visited = new Set<string>();
    const queue: string[] = [];
    const ordered: string[] = [];

    if (!this.courses[startCode]) return [];

    visited.add(startCode);
    queue.push(startCode);

    while (queue.length > 0) {
      const current = queue.shift()!;
      ordered.push(current);

      const neighbors = this.adjList[current] || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return ordered;
  }

  // DFS: Explore all chains from starting course
  dfs(startCode: string): string[] {
    const visited = new Set<string>();
    const ordered: string[] = [];

    const explore = (node: string) => {
      visited.add(node);
      ordered.push(node);
      const neighbors = this.adjList[node] || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          explore(neighbor);
        }
      }
    };

    if (this.courses[startCode]) {
      explore(startCode);
    }

    return ordered;
  }

  // --- CYCLE DETECTION ---
  hasCycle(): boolean {
    const status: { [code: string]: 'unvisited' | 'visiting' | 'visited' } = {};
    for (const key in this.courses) {
      status[key] = 'unvisited';
    }

    const dfsDetect = (u: string): boolean => {
      status[u] = 'visiting';
      const neighbors = this.adjList[u] || [];
      for (const v of neighbors) {
        if (status[v] === 'visiting') return true;
        if (status[v] === 'unvisited') {
          if (dfsDetect(v)) return true;
        }
      }
      status[u] = 'visited';
      return false;
    };

    for (const u in this.courses) {
      if (status[u] === 'unvisited') {
        if (dfsDetect(u)) return true;
      }
    }
    return false;
  }

  // --- TOPOLOGICAL SORT ---
  topologicalSort(): string[] {
    if (this.hasCycle()) {
      return []; // Topological sort is impossible with cycles
    }

    // Kahn's algorithm or normal DFS topological sort
    const inDegree: { [code: string]: number } = {};
    for (const code in this.courses) {
      inDegree[code] = 0;
    }

    for (const u in this.adjList) {
      this.adjList[u].forEach(v => {
        if (inDegree[v] !== undefined) {
          inDegree[v]++;
        }
      });
    }

    const queue: string[] = [];
    for (const code in inDegree) {
      if (inDegree[code] === 0) {
        queue.push(code);
      }
    }

    // Sort queue initially by semester/code to look nice
    queue.sort((a, b) => {
      const sa = this.courses[a]?.creditos || 0;
      const sb = this.courses[b]?.creditos || 0;
      return sa - sb;
    });

    const result: string[] = [];
    while (queue.length > 0) {
      const u = queue.shift()!;
      result.push(u);

      const neighbors = this.adjList[u] || [];
      for (const v of neighbors) {
        inDegree[v]--;
        if (inDegree[v] === 0) {
          queue.push(v);
        }
      }
    }

    return result;
  }

  // --- SHORTEST PATH ---
  // Returns array of course codes from 'from' to 'to'
  getShortestPath(from: string, to: string): string[] | null {
    if (!this.courses[from] || !this.courses[to]) return null;
    if (from === to) return [from];

    const visited = new Set<string>([from]);
    const parent: { [child: string]: string } = {};
    const queue: string[] = [from];

    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (curr === to) {
        break;
      }
      const neighbors = this.adjList[curr] || [];
      for (const v of neighbors) {
        if (!visited.has(v)) {
          visited.add(v);
          parent[v] = curr;
          queue.push(v);
        }
      }
    }

    if (!visited.has(to)) return null;

    // reconstruct path
    const path: string[] = [];
    let curr = to;
    while (curr !== from) {
      path.push(curr);
      curr = parent[curr];
    }
    path.push(from);
    return path.reverse();
  }

  // --- PREREQUISITES SEARCH ---
  // Direct prerequisites: any course u that has u -> code
  // Indirect: any ancestor
  getPrerequisites(code: string): { direct: string[], indirect: string[] } {
    const direct: string[] = [];
    const allAncestors = new Set<string>();

    // Build incoming/reverse edges list
    const incoming: { [u: string]: string[] } = {};
    for (const u in this.courses) {
      incoming[u] = [];
    }
    for (const u in this.adjList) {
      this.adjList[u].forEach(v => {
        if (incoming[v]) incoming[v].push(u);
      });
    }

    // Direct
    if (incoming[code]) {
      incoming[code].forEach(u => direct.push(u));
    }

    // Fetch indirect ancestors (excluding direct ones)
    const queue = [...direct];
    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (!allAncestors.has(curr)) {
        allAncestors.add(curr);
        const parents = incoming[curr] || [];
        queue.push(...parents);
      }
    }

    // Indirect includes all ancestors minus direct
    const indirect = Array.from(allAncestors).filter(u => !direct.includes(u));

    return { direct, indirect };
  }

  // Serialization helper
  getEdges() {
    const list: { from: string, to: string }[] = [];
    for (const u in this.adjList) {
      this.adjList[u].forEach(v => {
        list.push({ from: u, to: v });
      });
    }
    return list;
  }

  fromArray(nodes: Curso[], edges: { from: string, to: string }[]) {
    this.adjList = {};
    this.courses = {};
    nodes.forEach(c => this.addVertex(c));
    edges.forEach(e => this.addEdge(e.from, e.to));
  }
}
