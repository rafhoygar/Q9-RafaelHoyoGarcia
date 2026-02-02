import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Libro } from '../../models/libro.model';
import { ModalLibro } from '../modal-libro/modal-libro';

@Component({
  selector: 'app-listado-libros',
  standalone: true,
  imports: [CommonModule,ModalLibro],
  templateUrl: './listado-libros.html'
})
export class ListadoLibros {
  libros: Libro[] = [
    { titulo: 'Libro 1', autor: 'Autor 1', anio: 2020, editorial: 'Editorial A', paginas: 200, descripcion: 'Descripción del libro 1' },
    { titulo: 'Libro 2', autor: 'Autor 2', anio: 2021, editorial: 'Editorial B', paginas: 350, descripcion: 'Descripción del libro 2' }
  ];

  libroSeleccionado: Libro | null = null;

  seleccionarLibro(libro: Libro) {
    this.libroSeleccionado = libro;
  }

  cerrarModal() {
    this.libroSeleccionado = null;
  }
}

