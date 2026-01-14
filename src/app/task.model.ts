export interface Task {
  id?: number;
  titulo: string;
  descricao: string;
  status: 'A_FAZER' | 'EM_ANDAMENTO' | 'CONCLUIDA';
  data: string; // formato ISO YYYY-MM-DD
}
