import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InterpolationBinding } from './ejercicios/interpolation-binding/interpolation-binding';
import { EventBinding } from './ejercicios/event-binding/event-binding';
import { TwoWayBinding } from './ejercicios/two-way-binding/two-way-binding';
import { FormReactive } from './ejercicios/form-reactive/form-reactive';
import { FormRegistro } from './ejercicios/form-registro/form-registro';
import { FormTareas } from './ejercicios/form-tareas/form-tareas';
import { ListadoLibros } from './ejercicios/listado-libros/listado-libros';

export const routes: Routes = [
  { path: '', redirectTo: '/interpolation', pathMatch: 'full' },
  { path: 'interpolation', component: InterpolationBinding },
  { path: 'event-binding', component: EventBinding },
  { path: 'two-way-binding', component: TwoWayBinding },
  { path: 'reactive-form', component: FormReactive },
  { path: 'registro-form', component: FormRegistro },
  { path: 'tarea-form', component: FormTareas },
  { path: 'listado-libros', component: ListadoLibros }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

