import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-reactive',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-reactive.html'
})
export class FormReactive {
  nombre = new FormControl('', Validators.required);

  enviar() {
    alert('Formulario enviado: ' + this.nombre.value);
    this.nombre.reset();
  }
}

