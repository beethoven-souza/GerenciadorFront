import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Ferramenta de requisição
import { Observable } from 'rxjs'; // Tipo especial para dados assíncronos
import { Tarefa } from '../tarefa'; // A nossa interface (modelo)

@Injectable({
  providedIn: 'root',
})
export class TarefasService {
  // O endereço da sua API (adicionei o /api/tarefas no final)
  private apiUrl = 'https://localhost:7089/api/Tarefas';

  // Injetamos o HttpClient no construtor para poder usar
  constructor(private http: HttpClient) {}

  // Método para buscar a lista de tarefas
  getTarefas(): Observable<Tarefa[]> {
    return this.http.get<Tarefa[]>(this.apiUrl);
  }

  // Método para editar uma tarefa existente
  editarTarefa(tarefa: Tarefa): Observable<Tarefa> {
    const urlEditar = `${this.apiUrl}/${tarefa.id}`;

    return this.http.put<Tarefa>(urlEditar, tarefa);
  }
}
