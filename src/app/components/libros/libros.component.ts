// src/app/components/libros/libros.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LibrosService } from '../../services/libros.service';
import { CardComponent } from '../../components/card/card.componen';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, CardComponent],
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.scss']
})
export class LibrosComponent implements OnInit {
  libros: any[] = [];
  librosFiltrados: any[] = [];
  searchTerm = '';

  constructor(private librosService: LibrosService, private router: Router) {}

  ngOnInit(): void {
    this.cargarLibros();
  }

  cargarLibros() {
    this.librosService.getAllLibros().subscribe({
      next: (data) => {
        this.libros = data;
        this.librosFiltrados = data;
      },
      error: (err) => console.error('Error cargando libros:', err)
    });
  }

  // Método robusto: acepta libro o id; detecta id o _id
  verDetalle(libroOrId: any) {
    const id = typeof libroOrId === 'number'
      ? libroOrId
      : (libroOrId?.id ?? libroOrId?._id);

    if (id === undefined || id === null) {
      console.warn('verDetalle: id no encontrado en', libroOrId);
      return;
    }
    this.router.navigate(['/libros', id]);
  }
}
