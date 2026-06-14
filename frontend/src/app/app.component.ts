import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';
import { TabType, Estudiante, Curso, Catedratico, Inscripcion, GraphEdge } from './models/types';
import { EstudiantesTabComponent } from './components/estudiantes/estudiantes-tab.component';
import { CursosTabComponent } from './components/cursos/cursos-tab.component';
import { CatedraticosTabComponent } from './components/catedraticos/catedraticos-tab.component';
import { GrafoTabComponent } from './components/grafo/grafo-tab.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EstudiantesTabComponent, CursosTabComponent, CatedraticosTabComponent, GrafoTabComponent],
  template: `
<div class="app-shell">

  <!-- HEADER -->
  <header class="app-header">
    <div class="header-inner">
      <div class="brand">
        <div class="brand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
        </div>
        <div>
          <div class="brand-title">
            UniTrack
            <span class="brand-badge">Fines Académicos</span>
          </div>
          <div class="brand-sub">Universidad Regional de Guatemala • Plataforma Integral de Gestión Universitaria</div>
        </div>
      </div>

      <nav class="nav-tabs">
        <button class="nav-tab" [class.active]="activeTab==='estudiantes'" (click)="setTab('estudiantes')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Estudiantes
        </button>
        <button class="nav-tab" [class.active]="activeTab==='cursos'" (click)="setTab('cursos')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          Catálogo Cursos
        </button>
        <button class="nav-tab" [class.active]="activeTab==='catedraticos'" (click)="setTab('catedraticos')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>
          Catedráticos
        </button>
        <button class="nav-tab" [class.active]="activeTab==='grafo'" (click)="setTab('grafo')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
          Pensum Académico
        </button>
      </nav>
    </div>
  </header>

  <!-- MAIN -->
  <main class="app-main">
    <div *ngIf="loading" class="loading-center">
      <svg class="spin" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
      <span>Cargando módulos interactivos de UniTrack...</span>
    </div>

    <ng-container *ngIf="!loading">
      <app-estudiantes-tab
        *ngIf="activeTab==='estudiantes'"
        [estudiantes]="estudiantes"
        [selectedStudent]="selectedStudent"
        (selectStudent)="selectedStudent = $event"
        (deleteStudent)="deleteStudent($event)"
        (invertList)="invertList()"
        (addStudent)="addStudent($event)"
        (addInscripcion)="addInscripcion($event)"
        (deleteInscripcion)="deleteInscripcion($event)"
        (sortHistorial)="sortHistorial()"
      ></app-estudiantes-tab>

      <app-cursos-tab
        *ngIf="activeTab==='cursos'"
        [cursos]="cursos"
        [avlTreeData]="avlTreeData"
        [cursosMinMax]="cursosMinMax"
        (addCurso)="addCurso($event)"
        (deleteCurso)="deleteCurso($event)"
        (fetchTraversal)="fetchTraversal($event)"
      ></app-cursos-tab>

      <app-catedraticos-tab
        *ngIf="activeTab==='catedraticos'"
        [catedraticos]="catedraticos"
        [catedraticosVisual]="catedraticosVisual"
        [catedraticosStats]="catedraticosStats"
        [hashConfig]="hashConfig"
        (addCatedratico)="addCatedratico($event)"
        (deleteCatedratico)="deleteCatedratico($event)"
        (updateHashConfig)="updateHashConfig($event)"
        (searchProf)="searchProf($event)"
      ></app-catedraticos-tab>

      <app-grafo-tab
        *ngIf="activeTab==='grafo'"
        [graphNodes]="graphNodes"
        [graphEdges]="graphEdges"
        [cycleStatus]="cycleStatus"
        (addEdge)="addEdge($event)"
        (deleteEdge)="deleteEdge($event)"
        (runBFS)="runBFS($event)"
        (runDFS)="runDFS($event)"
        (runTopologicalSort)="runTopologicalSort()"
        (runShortestPath)="runShortestPath($event)"
        (queryPrereqs)="queryPrereqs($event)"
      ></app-grafo-tab>
    </ng-container>
  </main>

  <!-- FOOTER -->
  <footer class="app-footer">
    <p>© 2026 UniTrack - Facultad de Ingeniería en Sistemas. Todos los derechos reservados.</p>
    <p>Proyecto de Estructura de Datos (Fases 1, 2, 3 y 4 completamente manuales)</p>
  </footer>
</div>
  `
})
export class AppComponent implements OnInit {
  activeTab: TabType = 'estudiantes';
  loading = true;

  estudiantes: Estudiante[] = [];
  selectedStudent: Estudiante | null = null;
  cursos: Curso[] = [];
  avlTreeData: any = null;
  cursosMinMax: { min: Curso | null; max: Curso | null } = { min: null, max: null };
  catedraticos: Catedratico[] = [];
  catedraticosVisual: any[] = [];
  catedraticosStats: any = { size: 11, count: 0, collisions: 0, loadFactor: 0 };
  hashConfig = { hashMode: 'division', resolutionMode: 'chaining' };
  graphNodes: Curso[] = [];
  graphEdges: GraphEdge[] = [];
  cycleStatus: boolean | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadAll(); }

  setTab(tab: TabType) { this.activeTab = tab; }

  loadAll() {
    this.loading = true;
    let done = 0;
    const check = () => { if (++done === 4) this.loading = false; };

    this.api.getEstudiantes().subscribe({ next: d => { this.estudiantes = d; check(); }, error: check });
    this.api.getCursos().subscribe({ next: d => {
      this.cursos = d;
      this.api.getAVLTree().subscribe(t => this.avlTreeData = t);
      this.api.getMinMaxCursos().subscribe(m => this.cursosMinMax = m);
      check();
    }, error: check });
    this.api.getCatedraticos().subscribe({ next: d => {
      this.catedraticos = d;
      this.refreshHashVisual();
      check();
    }, error: check });
    this.api.getGraphNodes().subscribe({ next: nodes => {
      this.graphNodes = nodes;
      this.api.getGraphEdges().subscribe(edges => this.graphEdges = edges);
      this.api.detectCycles().subscribe(c => this.cycleStatus = c);
      check();
    }, error: check });
  }

  refreshHashVisual() {
    this.api.getCatedraticosVisual().subscribe(v => this.catedraticosVisual = v);
    this.api.getCatedraticosStats().subscribe(s => this.catedraticosStats = s);
  }

  // === ESTUDIANTES ===
  addStudent(d: { carnet: string; nombre: string; correo: string }) {
    this.api.createEstudiante(d).subscribe({
      next: () => this.api.getEstudiantes().subscribe(e => this.estudiantes = e),
      error: (err) => alert(err?.error?.message || 'Error al crear estudiante')
    });
  }

  deleteStudent(carnet: string) {
    if (!confirm('¿Eliminar este estudiante?')) return;
    this.api.deleteEstudiante(carnet).subscribe(() => {
      if (this.selectedStudent?.carnet === carnet) this.selectedStudent = null;
      this.api.getEstudiantes().subscribe(e => this.estudiantes = e);
    });
  }

  invertList() {
    this.api.invertirLista().subscribe(() => this.api.getEstudiantes().subscribe(e => this.estudiantes = e));
  }

  addInscripcion(ins: Inscripcion) {
    if (!this.selectedStudent) return;
    const carnet = this.selectedStudent.carnet;
    this.api.addInscripcion(carnet, ins).subscribe(() =>
      this.api.getEstudiante(carnet).subscribe(e => {
        this.selectedStudent = e;
        this.api.getEstudiantes().subscribe(es => this.estudiantes = es);
      })
    );
  }

  deleteInscripcion(codigo: string) {
    if (!this.selectedStudent) return;
    const carnet = this.selectedStudent.carnet;
    this.api.deleteInscripcion(carnet, codigo).subscribe(() =>
      this.api.getEstudiante(carnet).subscribe(e => {
        this.selectedStudent = e;
        this.api.getEstudiantes().subscribe(es => this.estudiantes = es);
      })
    );
  }

  sortHistorial() {
    if (!this.selectedStudent) return;
    this.api.getHistorialOrdenado(this.selectedStudent.carnet).subscribe(sorted =>
      this.selectedStudent = { ...this.selectedStudent!, historial: sorted }
    );
  }

  // === CURSOS ===
  addCurso(d: Curso) {
    this.api.createCurso(d).subscribe(() => {
      this.api.getCursos().subscribe(c => { this.cursos = c; });
      this.api.getAVLTree().subscribe(t => this.avlTreeData = t);
      this.api.getMinMaxCursos().subscribe(m => this.cursosMinMax = m);
      this.api.getGraphNodes().subscribe(n => this.graphNodes = n);
    });
  }

  deleteCurso(codigo: string) {
    this.api.deleteCurso(codigo).subscribe(() => {
      this.api.getCursos().subscribe(c => this.cursos = c);
      this.api.getAVLTree().subscribe(t => this.avlTreeData = t);
      this.api.getMinMaxCursos().subscribe(m => this.cursosMinMax = m);
    });
  }

  fetchTraversal(_type: string) {} // handled inside cursos-tab

  // === CATEDRATICOS ===
  addCatedratico(d: Catedratico) {
    this.api.createCatedratico(d).subscribe(() => {
      this.api.getCatedraticos().subscribe(c => this.catedraticos = c);
      this.refreshHashVisual();
    });
  }

  deleteCatedratico(codigo: string) {
    this.api.deleteCatedratico(codigo).subscribe(() => {
      this.api.getCatedraticos().subscribe(c => this.catedraticos = c);
      this.refreshHashVisual();
    });
  }

  updateHashConfig(cfg: { hashMode: string; resolutionMode: string }) {
    this.hashConfig = cfg;
    this.api.updateHashConfig(cfg).subscribe(() => this.refreshHashVisual());
  }

  searchProf(_codigo: string) {} // handled inside catedraticos-tab

  // === GRAFO ===
  addEdge(edge: GraphEdge) {
    this.api.addEdge(edge).subscribe(() => {
      this.api.getGraphEdges().subscribe(e => this.graphEdges = e);
      this.api.detectCycles().subscribe(c => this.cycleStatus = c);
    });
  }

  deleteEdge(edge: GraphEdge) {
    this.api.deleteEdge(edge.from, edge.to).subscribe(() => {
      this.api.getGraphEdges().subscribe(e => this.graphEdges = e);
      this.api.detectCycles().subscribe(c => this.cycleStatus = c);
    });
  }

  runBFS(_codigo: string) {}
  runDFS(_codigo: string) {}
  runTopologicalSort() {}
  runShortestPath(_p: { from: string; to: string }) {}
  queryPrereqs(_codigo: string) {}
}
