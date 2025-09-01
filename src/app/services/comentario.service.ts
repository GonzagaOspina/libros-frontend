import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment';

export interface ComentarioDTO {
  id: number;
  contenido: string;
  fecha: string;
  libroId: number;
}

export interface ComentarioCreateDTO {
  contenido: string;
  libroId: number;
}

@Injectable({
  providedIn: 'root'
})
export class ComentariosService {
  private apiUrl = `${environment.apiUrl}/comentarios`;

  constructor(private http: HttpClient) {}

  getComentariosByLibro(libroId: number): Observable<ComentarioDTO[]> {
    return this.http.get<ComentarioDTO[]>(`${this.apiUrl}/libro/${libroId}`);
  }

  agregarComentario(dto: ComentarioCreateDTO): Observable<ComentarioDTO> {
    return this.http.post<ComentarioDTO>(this.apiUrl, dto);
  }

  // Opcional: eliminar comentario
  deleteComentario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
