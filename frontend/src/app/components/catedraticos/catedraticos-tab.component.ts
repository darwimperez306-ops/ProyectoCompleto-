import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Catedratico } from '../../models/types';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-catedraticos-tab',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catedraticos-tab.component.html'
})
export class CatedraticosTabComponent {
  @Input() catedraticos: Catedratico[] = [];
  @Input() catedraticosVisual: any[] = [];
  @Input() catedraticosStats: any = { size: 11, count: 0, collisions: 0, loadFactor: 0 };
  @Input() hashConfig = { hashMode: 'division', resolutionMode: 'chaining' };

  @Output() addCatedratico = new EventEmitter<Catedratico>();
  @Output() deleteCatedratico = new EventEmitter<string>();
  @Output() updateHashConfig = new EventEmitter<{ hashMode: string; resolutionMode: string }>();
  @Output() searchProf = new EventEmitter<string>();

  showAddForm = false;
  searchCode = '';
  searchResult: Catedratico | null = null;
  newProf: Catedratico = { codigo: '', nombre: '', apellido: '', especialidad: '', correo: '', cursosAsignados: [] };

  constructor(private api: ApiService) {}

  onHashModeChange(val: string) { this.updateHashConfig.emit({ ...this.hashConfig, hashMode: val }); }
  onResolutionChange(val: string) { this.updateHashConfig.emit({ ...this.hashConfig, resolutionMode: val }); }

  doSearch() {
    if (!this.searchCode) return;
    this.api.buscarCatedratico(this.searchCode).subscribe({
      next: r => this.searchResult = r,
      error: () => { alert('No encontrado'); this.searchResult = null; }
    });
  }

  submitProf() {
    if (!this.newProf.codigo || !this.newProf.nombre) return;
    this.addCatedratico.emit({ ...this.newProf });
    this.newProf = { codigo: '', nombre: '', apellido: '', especialidad: '', correo: '', cursosAsignados: [] };
    this.showAddForm = false;
  }

  get loadPercent() { return Math.min((this.catedraticosStats?.loadFactor || 0) * 100, 100); }
  get isChaining() { return this.hashConfig.resolutionMode === 'chaining'; }
}
