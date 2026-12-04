import { Service } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Jogador } from '../model/jogador';
import { Escalacao } from '../model/escalacao';
import { ESCALACOES_INICIAIS, JOGADORES_BRASIL, JOGADORES_MUNDO } from '../data/dados-iniciais';

@Service()
export class DbService extends Dexie {

  jogadores!: Table<Jogador, number>;
  escalacoes!: Table<Escalacao, number>;

  constructor() {
    super("ProFantasyDB");

    this.version(1).stores({
      jogadores: "++id, nomeJogador, equipe, kills, deaths, assists, escalacaoId",
      escalacoes: "++id, nome, nomeUsuario, dataCriacao"
    });


    this.on('populate', () => {

      return this.escalacoes.add(ESCALACOES_INICIAIS[0])
        .then(idBrasil => {

          const jogadoresBrasil = JOGADORES_BRASIL.map(jogador => ({ ...jogador, escalacaoId: idBrasil }));

          return this.jogadores.bulkAdd(jogadoresBrasil);

        }).then(() => { return this.escalacoes.add(ESCALACOES_INICIAIS[1]); }).then(idMundo => {

          const jogadoresMundo = JOGADORES_MUNDO.map(jogador => ({ ...jogador, escalacaoId: idMundo }));

          return this.jogadores.bulkAdd(jogadoresMundo);

        });
    });
  }
}
