import { computed, inject, Service, signal } from '@angular/core';
import { DbService } from './db-service';
import { Escalacao } from '../model/escalacao';
import { Jogador } from '../model/jogador';
import { JogadorService } from './jogador-service';
import { computeMsgId } from '@angular/compiler';

@Service()
export class EscalacaoService {

  private dbService = inject(DbService);

  private escalacaoSignal = signal<Escalacao[]>([]);

  private jogadorSignal = signal<Jogador[]>([]);

  escalacoes = this.escalacaoSignal.asReadonly();

  private selecionadaId = signal<number | null>(null);

  escalacaoAtivaId = computed(() => {
    const id = this.selecionadaId();

    if (this.escalacoes().some(escalacao => escalacao.id === id)) {
      return id;
    }

    return this.escalacoes()[0]?.id ?? null;
  })

  /*constructor() {
    this.dbService.jogadores.toArray().then(jogadores => {
      this.jogadorSignal.set(jogadores);
    })
  }*/

  constructor() {
    this.dbService.escalacoes.toArray().then(escalacoes => {
      this.escalacaoSignal.set(escalacoes);
    });
  }

  addEscalacao(novaEscalacao: Escalacao) {
    return this.dbService.escalacoes.add(novaEscalacao)
      .then(novoId => {
        novaEscalacao.id = novoId;

        this.escalacaoSignal.update(escalacoes => [...escalacoes, novaEscalacao])

        this.selecionarEscalacao(novoId);
      });

  }

  getEscalacao(id: number) {
    return this.dbService.escalacoes.get(id);
  }

  atualizarEscalacao(
    id: number,
    nome: string,
    nomeUsuario: string,
    dataCriacao: string
  ) {

    return this.dbService.escalacoes.update(id, {
      nome,
      nomeUsuario,
      dataCriacao
    }).then(quantidade => {

      if (quantidade === 0) {
        return false;
      }

      return this.dbService.escalacoes.toArray()
        .then(escalacoes => {
          this.escalacaoSignal.set(escalacoes);

          return true;
        });
    });

  }

  removerEscalacao(id: number) {
    return this.dbService.jogadores
      .where('escalacaoId')
      .equals(id)
      .count()
      .then(quantidade => {
        if (quantidade > 0) {
          return false;
        }

        return this.dbService.escalacoes.delete(id)
          .then(() => {
            this.escalacaoSignal.update(escalacoes =>
              escalacoes.filter(escalacao => escalacao.id !== id)
            );

            return true;
          })
      })
  }

  selecionarEscalacao(id: number | null) {
    this.selecionadaId.set(id);
  }

  nomeEscalacao(id?: number): string {

    return this.escalacoes()
      .find(escalacao => escalacao.id === id)?.nome ?? 'Sem escalação';
  }

}