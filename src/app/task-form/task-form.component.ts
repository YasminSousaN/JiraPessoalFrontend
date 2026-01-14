import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  task: Task = {
    titulo: '',
    descricao: '',
    status: 'A_FAZER',
    data: new Date().toISOString().substring(0,10)
  };

  constructor(private taskService: TaskService, private router: Router) { }

  salvar(): void {
    this.taskService.criar(this.task).subscribe(() => {
      this.router.navigate(['/task-list']);
    });
  }
}