import { Component, OnInit } from '@angular/core';
import { Note } from '../note.model';
import { NoteService } from '../note.service';

@Component({
  selector: 'app-note-list',
  templateUrl: './note-list.component.html',
  styleUrls: ['./note-list.component.css']
})
export class NoteListComponent implements OnInit {

  notes: Note[] = [];

  // controla qual nota está sendo editada
  notaEmEdicao: Note | null = null;

  constructor(private noteService: NoteService) {}

  ngOnInit(): void {
    this.carregarNotes();
  }

  carregarNotes(): void {
    this.noteService.listar().subscribe({
      next: (data) => this.notes = data,
      error: (err) => console.error(err)
    });
  }

  deletar(id?: number): void {
    if (id) {
      this.noteService.deletar(id).subscribe(() => this.carregarNotes());
    }
  }

  editar(nota: Note): void {
    this.notaEmEdicao = { ...nota }; // cópia
  }

  cancelarEdicao(): void {
    this.notaEmEdicao = null;
  }

  salvarEdicao(): void {
    if (!this.notaEmEdicao?.id) return;

    this.noteService
      .editar(this.notaEmEdicao.id, this.notaEmEdicao)
      .subscribe(() => {
        this.carregarNotes();
        this.notaEmEdicao = null;
      });
  }
}
