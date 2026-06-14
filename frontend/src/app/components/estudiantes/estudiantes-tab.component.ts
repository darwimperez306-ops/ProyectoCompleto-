import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Estudiante, Inscripcion } from '../../models/types';

@Component({
  selector: 'app-estudiantes-tab',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes-tab.component.html'
})
export class EstudiantesTabComponent implements OnChanges {
  @Input() estudiantes: Estudiante[] = [];
  @Input() selectedStudent: Estudiante | null = null;

  @Output() selectStudent = new EventEmitter<Estudiante>();
  @Output() deleteStudent = new EventEmitter<string>();
  @Output() invertList = new EventEmitter<void>();
  @Output() addStudent = new EventEmitter<{ carnet: string; nombre: string; correo: string }>();
  @Output() addInscripcion = new EventEmitter<Inscripcion>();
  @Output() deleteInscripcion = new EventEmitter<string>();
  @Output() sortHistorial = new EventEmitter<void>();

  showAddStudent = false;
  showAddInscripcion = false;
  newStudent = { carnet: '', nombre: '', correo: '' };
  newIns: Inscripcion = { codigoCurso: '', nombreCurso: '', semestre: 1, nota: 0 };

  ngOnChanges() { if (!this.selectedStudent) this.showAddInscripcion = false; }

  submitStudent() {
    const { carnet, nombre, correo } = this.newStudent;
    if (!carnet || !nombre || !correo) return;
    this.addStudent.emit({ carnet, nombre, correo });
    this.newStudent = { carnet: '', nombre: '', correo: '' };
    this.showAddStudent = false;
  }

  submitInscripcion() {
    if (!this.newIns.codigoCurso || !this.newIns.nombreCurso) return;
    this.addInscripcion.emit({ ...this.newIns });
    this.newIns = { codigoCurso: '', nombreCurso: '', semestre: 1, nota: 0 };
    this.showAddInscripcion = false;
  }

  initial(nombre: string) { return nombre.charAt(0).toUpperCase(); }
  isPass(nota: number) { return nota >= 61; }
}
