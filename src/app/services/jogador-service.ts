import { computed, inject, Injectable, signal } from '@angular/core';
import { Jogador } from '../model/jogador';
import { DbService } from './db-service';
import { EscalacaoService } from './escalacao-service';

@Injectable({
  providedIn: 'root',
})
export class JogadorService {

  private dbService = inject(DbService);

  private escalacaoService = inject(EscalacaoService);

  //lista
  private jogadorSignal = signal<Jogador[]>([]);

  //signal para leitura
  jogadores = this.jogadorSignal.asReadonly();

  jogadoresDaEscalacao = computed(() => {
    const id = this.escalacaoService.escalacaoAtivaId();

    if (id === null) {
      return [];
    }

    return this.jogadores().filter(jogador => jogador.escalacaoId === id);
  })

  jogadoresTitulares = computed(() => {
    return this.jogadoresDaEscalacao().filter(jogador => jogador.titular === true);
  });

  jogadoresReservas = computed(() => {
    return this.jogadoresDaEscalacao().filter(jogador => jogador.titular !== true);
  });

  totalTitulares = computed(() => {
    return this.jogadoresTitulares().length;
  });

  totalReservas = computed(() => {
    return this.jogadoresReservas().length;
  });

  escalacaoCompleta = computed(() => {
    return this.totalTitulares() >= 5;
  })

  constructor() {
    //carrega os jogadores que estão no indexedb
    this.dbService.jogadores.toArray().then(jogadores => {
      this.jogadorSignal.set(jogadores);
    });
  }

  addJogador(novoJogador: Jogador) {
    return this.dbService.jogadores.add(novoJogador).then(novoId => {

      //guarda o id do jogo
      novoJogador.id = novoId;

      //atualiza a lista com o jogo
      this.jogadorSignal.update(jogador => [...jogador, novoJogador]);
    })
  }

  removerJogador(id: number) {
    return this.dbService.jogadores.delete(id).then(() => {
      this.jogadorSignal.update(jogadores => jogadores.filter(jogador => jogador.id !== id));
    })

  }

  atualizarJogador(id: number, nomeJogador: string, equipe: string,
    posicao: string, kills: number, deaths: number, assists: number,
    escalacaoId: number, titular: boolean) {

    return this.dbService.jogadores
      .update(id, {
        nomeJogador: nomeJogador, equipe: equipe,
        posicao: posicao, kills: kills, deaths: deaths, assists: assists,
        escalacaoId: escalacaoId, titular: titular
      })
      .then(() => this.dbService.jogadores.toArray())
      .then(jogadores => this.jogadorSignal.set(jogadores));
  }


  getJogador(id: number) {
    return this.dbService.jogadores.get(id);
  }

  escalarJogador(id: number) {

    if (this.totalTitulares() >= 5) {
      return Promise.resolve(false);
    }

    return this.dbService.jogadores
      .update(id, { titular: true })
      .then(quantidade => {

        if (quantidade === 0) {
          return false;
        }

        return this.dbService.jogadores.toArray()
          .then(jogadores => {
            this.jogadorSignal.set(jogadores);
            return true;
          })
      }
      )
  }

  reservarJogador(id: number) {

    return this.dbService.jogadores
      .update(id, { titular: false })
      .then(quantidade => {

        if (quantidade === 0) {
          return false;
        }

        return this.dbService.jogadores.toArray()
          .then(jogadores => {

            this.jogadorSignal.set(jogadores);

            return true;
          });
      });
  }
}
