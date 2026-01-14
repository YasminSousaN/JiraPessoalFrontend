import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Note } from './note.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private baseUrl = 'http://localhost:8080/notes';
  private apiUrl = 'http://localhost:8080/notes';

  constructor(private http: HttpClient) { }

  listar(): Observable<Note[]> {
    return this.http.get<Note[]>(this.baseUrl);
  }

  criar(note: Note): Observable<Note> {
    return this.http.post<Note>(this.baseUrl, note);
  }

  atualizar(note: Note): Observable<Note> {
    return this.http.put<Note>(`${this.baseUrl}/${note.id}`, note);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  buscarPorId(id: number) {
  return this.http.get<Note>(`${this.apiUrl}/${id}`);
  }
  editar(id: number, note: Note) {
  return this.http.put(`${this.apiUrl}/${id}`, note);
}
}