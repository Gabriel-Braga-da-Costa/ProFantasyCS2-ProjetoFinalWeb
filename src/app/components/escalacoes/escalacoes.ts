import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { PontuacaoService } from '../../services/pontuacao-service';
import { EscalacaoService } from '../../services/escalacao-service';
import { JogadorService } from '../../services/jogador-service';
import { Jogador } from '../../model/jogador';
import { HotToastService } from '@ngxpert/hot-toast';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-escalacoes',
  imports: [RouterLink],
  templateUrl: './escalacoes.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './escalacoes.css',
})
export class Escalacoes {

  pontuacaoService = inject(PontuacaoService);

  escalacaoService = inject(EscalacaoService);

  jogadorService = inject(JogadorService);

  private toast = inject(HotToastService);

  jogadoresExibidos = computed(() => {
    return this.jogadorService.jogadores();
  });

  titulares = this.jogadorService.jogadoresTitulares;

  reservas = this.jogadorService.jogadoresReservas;

  totalTitulares = this.jogadorService.totalTitulares;

  pontuacaoTotal = computed(() => {
    return this.pontuacaoService.calcularPontosEscalacao(this.titulares());
  });

  escalar(jogador: Jogador) {

    this.jogadorService.escalarJogador(jogador.id!)
      .then((resultado: boolean) => {

        if (resultado) {
          this.toast.success('Jogador escalado com sucesso!');

        } else {
          this.toast.error('Não foi possível escalar o jogador!');
        }
      });
  }

  reservar(jogador: Jogador) {

    this.jogadorService.reservarJogador(jogador.id!).then(resultado => {

      if(resultado){
        this.toast.success('Jogador reservado com sucesso!');
      } else {
        this.toast.error('Não foi possível reservar o jogador');
      }
    });
  }

  removerJogador(jogador: Jogador) {
    this.jogadorService.removerJogador(jogador.id!)
      .then(() => {
        this.toast.success('Jogador removido com sucesso!');
      })
      .catch(() => {
        this.toast.error('Erro ao remover o jogador!');
      })

  }

}
