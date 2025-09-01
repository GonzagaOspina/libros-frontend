import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LibrosService, Libro } from '../../services/libros.service';
import { ComentarioComponent } from '../comentarios/comentario.component';

@Component({
  selector: 'app-libro-detail',
  standalone: true,
  imports: [CommonModule, ComentarioComponent, RouterModule],
  templateUrl: './libro-detail.html',
  styleUrls: ['./libro-detail.scss']
})
export class LibroDetailComponent implements OnInit {
  libro?: Libro;

  constructor(
    private route: ActivatedRoute,
    private librosService: LibrosService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (id !== null) {
      this.librosService.getLibroById(id).subscribe(libro => this.libro = libro);
    } else {
      console.warn('Libro ID no válido en la URL');
    }
  }
}
