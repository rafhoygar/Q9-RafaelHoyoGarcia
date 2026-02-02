import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-registro',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-registro.html'
})
export class FormRegistro {
  registroForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  registrar() {
    alert('Usuario registrado: ' + this.registroForm.value.email);
    this.registroForm.reset();
  }
}

