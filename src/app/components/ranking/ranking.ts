import { Component, inject } from '@angular/core';
import { RankingService } from '../../services/ranking-service';
import { PontuacaoService } from '../../services/pontuacao-service';

@Component({
  imports: [],
  selector: 'app-ranking',
  styleUrl: './ranking.css',
  templateUrl: './ranking.html',
})
export class Ranking {

  rankingService = inject(RankingService);

  pontuacaoService = inject(PontuacaoService);

  jogadores = this.rankingService.ranking;

  totalJogadores = this.rankingService.totalJogadores;

  mediaPontuacao = this.rankingService.mediaPontuacao;

  liderRanking = this.rankingService.liderRanking;
}
