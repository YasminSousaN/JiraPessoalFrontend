import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Note } from '../note.model';
import { NoteService } from '../note.service';

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.component.html',
  styleUrls: ['./note-form.component.css']
})
export class NoteFormComponent {

  note: Note = {
    titulo: '',
    conteudo: '',
    data: new Date().toISOString().substring(0,10),
    status: 'TODO'
  };

  constructor(private noteService: NoteService, private router: Router) { }

  salvar(): void {
    this.noteService.criar(this.note).subscribe(() => {
      this.router.navigate(['/note-list']);
    });
  }
}
