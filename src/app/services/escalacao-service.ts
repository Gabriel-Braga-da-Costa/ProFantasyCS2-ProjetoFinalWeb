import { inject, Service, signal } from '@angular/core';
import { DbService } from './db-service';
import { Escalacao } from '../model/escalacao';
import { Jogador } from '../model/jogador';
import { JogadorService } from './jogador-service';

@Service()
export class EscalacaoService {

  private dbService = inject(DbService);

  private jogadorSignal = signal<Jogador[]>([]);

  constructor() {
    this.dbService.jogadores.toArray().then(jogadores => {
      this.jogadorSignal.set(jogadores);
    })
  }

  

}
