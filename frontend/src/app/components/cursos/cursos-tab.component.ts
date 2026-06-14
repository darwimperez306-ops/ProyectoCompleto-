import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso } from '../../models/types';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-cursos-tab',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cursos-tab.component.html'
})
export class CursosTabComponent implements OnInit {
  @Input() cursos: Curso[] = [];
  @Input() avlTreeData: any = null;
  @Input() cursosMinMax: { min: Curso | null; max: Curso | null } = { min: null, max: null };
  @Output() addCurso = new EventEmitter<Curso>();
  @Output() deleteCurso = new EventEmitter<string>();
  @Output() fetchTraversal = new EventEmitter<string>();

  treeMode: 'bst' | 'avl' = 'avl';
  traversalType: 'inorden' | 'preorden' | 'postorden' = 'inorden';
  traversalResult: Curso[] = [];
  showAddForm = false;
  newCurso: Curso = { codigo: '', nombre: '', creditos: 3, catedraticoAsignado: '', horario: '', cupoMaximo: 35 };

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadTraversal('inorden'); }

  loadTraversal(type: 'inorden' | 'preorden' | 'postorden') {
    this.traversalType = type;
    this.api.getCursosTraversal(type).subscribe(r => this.traversalResult = r);
  }

  submitCurso() {
    if (!this.newCurso.codigo || !this.newCurso.nombre) return;
    this.addCurso.emit({ ...this.newCurso });
    this.newCurso = { codigo: '', nombre: '', creditos: 3, catedraticoAsignado: '', horario: '', cupoMaximo: 35 };
    this.showAddForm = false;
    setTimeout(() => this.loadTraversal(this.traversalType), 500);
  }

  onDelete(codigo: string) {
    this.deleteCurso.emit(codigo);
    setTimeout(() => this.loadTraversal(this.traversalType), 500);
  }

  // Simple SVG tree renderer
  renderTree(node: any, x: number, y: number, spread: number): string {
    if (!node) return '';
    let svg = '';
    const r = 28;
    const dy = 70;
    if (node.left) {
      const lx = x - spread;
      svg += `<line x1="${x}" y1="${y}" x2="${lx}" y2="${y + dy}" stroke="#cbd5e1" stroke-width="1.5"/>`;
      svg += this.renderTree(node.left, lx, y + dy, spread / 1.8);
    }
    if (node.right) {
      const rx = x + spread;
      svg += `<line x1="${x}" y1="${y}" x2="${rx}" y2="${y + dy}" stroke="#cbd5e1" stroke-width="1.5"/>`;
      svg += this.renderTree(node.right, rx, y + dy, spread / 1.8);
    }
    svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="#1e3a8a" stroke="white" stroke-width="2"/>`;
    const label = (node.data?.codigo || '').substring(0, 6);
    svg += `<text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" fill="white" font-size="9" font-weight="700" font-family="monospace">${label}</text>`;
    if (node.height !== undefined) {
      svg += `<text x="${x + r - 4}" y="${y - r + 4}" text-anchor="middle" dominant-baseline="middle" fill="#f97316" font-size="8" font-weight="900">${node.height}</text>`;
    }
    return svg;
  }

  get treeSVG(): string {
    return this.avlTreeData ? this.renderTree(this.avlTreeData, 300, 40, 140) : '';
  }
}
