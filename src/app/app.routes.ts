import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LibrosComponent } from './components/libros/libros.component';
import { LibroDetailComponent } from './components/libro-detail/libro-detail.component';
import { ComentarioComponent } from './components/comentarios/comentario.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      { path: 'libros', component: LibrosComponent },
      { path: 'libros/:id', component: LibroDetailComponent },
      { path: 'comentarios/libro/:id', component: ComentarioComponent },
      { path: '', redirectTo: 'libros', pathMatch: 'full' }
    ]
  }
];
