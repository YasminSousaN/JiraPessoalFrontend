import { Component, OnInit } from '@angular/core';
import { Task } from '../task.model';
import { TaskService } from '../task.service';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];

  aFazer: Task[] = [];
  emAndamento: Task[] = [];
  concluida: Task[] = [];

  taskEmEdicao: Task | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.carregarTasks();
  }

  carregarTasks(): void {
    this.taskService.listar().subscribe(tasks => {
      this.tasks = tasks;
      this.organizarPorStatus();
    });
  }

  organizarPorStatus(): void {
    this.aFazer = this.tasks.filter(t => t.status === 'A_FAZER');
    this.emAndamento = this.tasks.filter(t => t.status === 'EM_ANDAMENTO');
    this.concluida = this.tasks.filter(t => t.status === 'CONCLUIDA');
  }

  drop(event: CdkDragDrop<Task[]>, novoStatus: 'A_FAZER' | 'EM_ANDAMENTO' | 'CONCLUIDA') {
    const task = event.previousContainer.data[event.previousIndex];

    if (event.previousContainer === event.container) {
      // Mesma lista → apenas move na posição
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // Lista diferente → transfere e atualiza status
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      task.status = novoStatus;
    }

    // Atualiza o backend com a nova ordem e status
    this.atualizarTodasTasksDaLista(event.container.data);
  }

  atualizarTodasTasksDaLista(lista: Task[]) {
    // Aqui atualizamos cada task da lista com o backend
    lista.forEach(t => {
      this.taskService.atualizar(t).subscribe();
    });
  }

  editar(task: Task) {
    this.taskEmEdicao = { ...task };
  }

  salvarEdicao() {
    if (this.taskEmEdicao) {
      this.taskService.atualizar(this.taskEmEdicao).subscribe(() => {
        this.taskEmEdicao = null;
        this.carregarTasks();
      });
    }
  }

  cancelarEdicao() {
    this.taskEmEdicao = null;
  }

  deletar(id?: number) {
    if (!id) return;
    this.taskService.deletar(id).subscribe(() => this.carregarTasks());
  }
}
