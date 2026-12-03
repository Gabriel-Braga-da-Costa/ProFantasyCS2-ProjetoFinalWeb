import { computed, inject, Service } from '@angular/core';
import { JogadorService } from './jogador-service';
import { PontuacaoService } from './pontuacao-service';
import { Jogador } from '../model/jogador';

@Service()
export class RankingService {

    private jogadorService = inject(JogadorService);

    private pontuacaoService = inject(PontuacaoService);

    ranking = computed(() => {
        const lista = [...this.jogadorService.jogadores()];

        lista.sort((a, b) =>
            this.pontuacaoService.calcularPontos(b) -
            this.pontuacaoService.calcularPontos(a)
        );

        return lista;
    });

    totalJogadores = computed(() => {
        return this.ranking().length;
    });

    mediaPontuacao = computed(() => {
        if (this.totalJogadores() === 0) {
            return 0;
        }

        return this.pontuacaoService.calcularPontosEscalacao(this.ranking()) / this.totalJogadores();
    });

    liderRanking = computed((): Jogador => {
        return this.ranking()[0];
    })

}
