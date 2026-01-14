import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para o HTML funcionar
import { Tarefa } from '../tarefa';
import { TarefasService } from '../services/tarefas.service';

@Component({
  selector: 'app-tarefas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarefas.component.html',
  styleUrl: './tarefas.component.css',
})
export class TarefasComponent implements OnInit {
  // Aqui guardaremos a lista de tarefas que virá da API
  tarefas: Tarefa[] = [];

  // Injetamos o nosso serviço aqui
  constructor(private tarefasService: TarefasService) {}

  // Esse método roda automaticamente quando o componente inicia
  ngOnInit(): void {
    this.tarefasService.getTarefas().subscribe((dados) => {
      this.tarefas = dados;
      console.log(this.tarefas); // Para vermos no console do navegador se chegou
    });
  }

  onCheckboxChange(tarefa: Tarefa) {
    // Como inverter o valor atual de tarefa.concluida?
    tarefa.concluida = !tarefa.concluida;

    this.tarefasService.editarTarefa(tarefa).subscribe((tarefaAtualizada) => {
      console.log('Tarefa atualizada:', tarefaAtualizada);
    });
  }
}
