import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso, GraphEdge } from '../../models/types';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-grafo-tab',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grafo-tab.component.html'
})
export class GrafoTabComponent {
  @Input() graphNodes: Curso[] = [];
  @Input() graphEdges: GraphEdge[] = [];
  @Input() cycleStatus: boolean | null = null;
  @Output() addEdge = new EventEmitter<GraphEdge>();
  @Output() deleteEdge = new EventEmitter<GraphEdge>();
  @Output() runBFS = new EventEmitter<string>();
  @Output() runDFS = new EventEmitter<string>();
  @Output() runTopologicalSort = new EventEmitter<void>();
  @Output() runShortestPath = new EventEmitter<{ from: string; to: string }>();
  @Output() queryPrereqs = new EventEmitter<string>();

  edgeSource = '';
  edgeDest = '';
  shortestFrom = '';
  shortestTo = '';

  bfsResult: Curso[] = [];
  dfsResult: Curso[] = [];
  topoResult: Curso[] = [];
  shortestResult: Curso[] = [];
  prereqDetails: { direct: Curso[]; indirect: Curso[] } | null = null;

  constructor(private api: ApiService) {}

  doAddEdge() {
    if (!this.edgeSource || !this.edgeDest) return;
    this.addEdge.emit({ from: this.edgeSource, to: this.edgeDest });
    this.edgeSource = ''; this.edgeDest = '';
  }

  doDeleteEdge(from: string, to: string) { this.deleteEdge.emit({ from, to }); }

  doBFS() {
    if (this.graphNodes.length === 0) return;
    this.api.getBFS(this.graphNodes[0].codigo).subscribe(r => this.bfsResult = r);
  }

  doDFS() {
    if (this.graphNodes.length === 0) return;
    this.api.getDFS(this.graphNodes[0].codigo).subscribe(r => this.dfsResult = r);
  }

  doTopo() { this.api.topologicalSort().subscribe(r => this.topoResult = r); }

  doShortest() {
    if (!this.shortestFrom || !this.shortestTo) return;
    this.api.shortestPath(this.shortestFrom, this.shortestTo).subscribe(r => this.shortestResult = r);
  }

  doPrereqs(codigo: string) {
    this.api.getPrerequisites(codigo).subscribe(r => this.prereqDetails = r);
  }

  getBFSCodigos(): string {
    return this.bfsResult.map(n => n.codigo).join(' → ');
  }

  getDFSCodigos(): string {
    return this.dfsResult.map(n => n.codigo).join(' → ');
  }
}
