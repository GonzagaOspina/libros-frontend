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
  