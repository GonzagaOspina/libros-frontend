import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComentariosService} from '../../services/comentario.service';
import { ComentarioDTO, ComentarioCreateDTO } from '../../services/dto/comentario.dto';
@Component({
    selector: 'app-comentario',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './comentario.component.html',
    styleUrls: ['./comentario.component.scss']
  })
  export class ComentarioComponent implements OnInit {
    @Input() libroId!: number;
  
    comentarios: ComentarioDTO[] = [];
    nuevoComentario: string = '';
  
    constructor(private comentariosService: ComentariosService) {}
  
    ngOnInit(): void {
      this.cargarComentarios();
    }
  
    cargarComentarios() {
      if (!this.libroId) return;
      this.comentariosService.getComentariosByLibro(this.libroId)
        .subscribe({
          next: coms => this.comentarios = coms,
          error: err => console.error('Error cargando comentarios:', err)
        });
    }
  
    agregarComentario(): void {
        console.log("Intentando enviar comentario:", this.nuevoComentario);
      
        if (!this.nuevoComentario.trim()) return;
      
        const dto: ComentarioCreateDTO = {
          libroId: this.libroId,
          contenido: this.nuevoComentario
        };
      
        this.comentariosService.agregarComentario(dto).subscribe({
          next: (comentario) => {
            console.log("Comentario agregado desde backend:", comentario);
            this.comentarios.push(comentario);
            this.nuevoComentario = '';
          },
          error: (err) => console.error('Error al agregar comentario', err)
        });
      }
      
      
  }