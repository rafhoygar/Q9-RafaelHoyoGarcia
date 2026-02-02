import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-tareas',
  templateUrl: './form-tareas.html',
  styleUrls: ['./form-tareas.css'],
  standalone: true,
  imports: [ReactiveFormsModule]
})
export class FormTareas {
  tareaForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    fechaInicio: new FormControl('', Validators.required),
    fechaFin: new FormControl('', Validators.required),
    prioridad: new FormControl('', Validators.required),
    estado: new FormControl('', Validators.required),
    descripcion: new FormControl('')
  });

  crearTarea() {
    if (this.tareaForm.valid) {
      const confirmado = confirm("Confirmando: la tarea se ha guardado correctamente");
      if (confirmado) {
        this.tareaForm.reset();
      }
    }
  }
}

