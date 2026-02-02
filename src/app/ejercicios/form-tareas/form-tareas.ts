import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-crear-tarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-tareas.html',
  styleUrl: './form-tareas.css',
})
export class FormTareas {

  tareaForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.tareaForm = this.fb.group({
      nombre: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      fechaFin: ['', Validators.required],
      prioridad: ['', Validators.required],
      estado: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
  }

  crearTarea() {
    if (this.tareaForm.valid) {
      const confirmado = confirm('La tarea se ha guardado correctamente');

      if (confirmado) {
        this.tareaForm.reset();
      }
    }
  }
}

