import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { TarefasComponent } from './tarefas/tarefas.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }, // Redireciona a raiz para o início
  { path: 'inicio', component: InicioComponent },
  { path: 'tarefas', component: TarefasComponent }
];