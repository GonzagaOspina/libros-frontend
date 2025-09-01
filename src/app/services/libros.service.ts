import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment';

export interface Libro {
  id: number;
  isbn: string;
  titulo: string;
  autor: string;
  categoria?: string;
  precio?: number;
  anio_publicacion?: number;
  stock?: number;
  url_imagen?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LibrosService {

  private apiUrl = `${environment.apiUrl}/libros`;

  constructor(private http: HttpClient) {}

  getAllLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.apiUrl);
  }

  getLibroById(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.apiUrl}/${id}`);
  }

  createLibro(libro: Partial<Libro>): Observable<Libro> {
    return this.http.post<Libro>(this.apiUrl, libro);
  }

  updateLibro(id: number, libro: Partial<Libro>): Observable<Libro> {
    return this.http.put<Libro>(`${this.apiUrl}/${id}`, libro);
  }

  deleteLibro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
