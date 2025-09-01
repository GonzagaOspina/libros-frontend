import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="header">
      <h1 class="logo">📚 MyBookStore</h1>
      <input type="text" placeholder="Buscar libros..." class="search-box" />
    </div>

    <!-- Aquí se renderizan las rutas hijas -->
    <router-outlet></router-outlet>
  `,
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {}
