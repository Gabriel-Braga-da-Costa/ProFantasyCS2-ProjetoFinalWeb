import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { CadastroJogadores } from './components/cadastro-jogadores/cadastro-jogadores';
import { Escalacoes } from './components/escalacoes/escalacoes';
import { Ranking } from './components/ranking/ranking';
import { Error } from './components/error/error';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'jogador/novo', component: CadastroJogadores },
    { path: 'jogador/:id/editar', component: CadastroJogadores },
    { path: 'escalacoes', component: Escalacoes },
    { path: 'ranking', component: Ranking },
    { path: '**', component: Error }

];
