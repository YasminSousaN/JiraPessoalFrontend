export interface Note {
  id?: number;
  titulo: string;
  conteudo: string;
  data: string; // formato ISO YYYY-MM-DD
  status: 'TODO' | 'DOING' | 'DONE';
}
