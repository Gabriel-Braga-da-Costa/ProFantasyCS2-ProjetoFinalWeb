import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EscalacaoService } from '../../services/escalacao-service';
import { JogadorService } from '../../services/jogador-service';
import { PontuacaoService } from '../../services/pontuacao-service';
import { HotToastService } from '@ngxpert/hot-toast';
import { Escalacao } from '../../model/escalacao';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-escalacoes',
  styleUrl: './lista-escalacoes.css',
  templateUrl: './lista-escalacoes.html',
})
export class ListaEscalacoes {

  escalacaoService = inject(EscalacaoService);

  jogadorService = inject(JogadorService);

  pontuacaoService = inject(PontuacaoService);

  private toast = inject(HotToastService);

  private router = inject(Router);

  escalacoes = this.escalacaoService.escalacoes;

  jogadoresDaEscalacao(id: number) {

    return this.jogadorService.jogadores()
      .filter(jogador => jogador.escalacaoId === id);
  }

  titularesDaEscalacao(id: number) {
    return this.jogadoresDaEscalacao(id)
      .filter(jogador => jogador.titular === true);
  }

  reservasDaEscalacao(id: number) {
    return this.jogadoresDaEscalacao(id)
      .filter(jogador => jogador.titular !== true);
  }

  pontuacaoEscalacao(id: number) {
    return this.pontuacaoService.calcularPontosEscalacao(
      this.titularesDaEscalacao(id)
    );
  }

  gerenciarEscalacao(escalacao: Escalacao) {
    this.escalacaoService.selecionarEscalacao(escalacao.id!);

    this.router.navigate(['/escalacoes']);
  }

  removerEscalacao(escalacao: Escalacao) {
    if (!confirm('Deseja realmente remover esta escalação?')) {
      return;
    }

    this.escalacaoService.removerEscalacao(escalacao.id!)
      .then(resultado => {
        if (resultado) {
          this.toast.success('Escalação removida com sucesso!');

        } else {
          this.toast.error('Esta escalação possui jogadores vinculados!');
        }
      })
      .catch(() => {
        this.toast.error('Erro ao remover escalação');
      })
  }
}
