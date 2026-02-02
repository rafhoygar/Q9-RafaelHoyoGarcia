import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Libro } from '../../models/libro.model';

@Component({
  selector: 'app-modal-libro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-libro.html',
  styleUrls: ['./modal-libro.css']
})
export class ModalLibro {
  @Input() libro!: Libro;
  @Output() cerrar = new EventEmitter<void>();

  cerrarModal() {
    this.cerrar.emit();
  }
}

