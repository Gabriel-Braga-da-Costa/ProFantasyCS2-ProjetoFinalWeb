
import { Component, inject, ChangeDetectionStrategy, computed } from '@angular/core';
import { JogadorService } from '../../services/jogador-service';
import { RouterLink } from '@angular/router';
import { Jogador } from '../../model/jogador';
import { PontuacaoService } from '../../services/pontuacao-service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.css',
})
export class Home {

  tituloSistema = 'PRO FANTASY CS SEASON 1';

  jogadorService = inject(JogadorService);

  pontuacaoService = inject(PontuacaoService);

  titulares = this.jogadorService.jogadoresTitulares;

  totalTitulares = this.jogadorService.totalTitulares;


  // Calcula a pontuação total dos titulares
  pontuacaoTotal = computed(() => {
    return this.pontuacaoService.calcularPontosEscalacao(
      this.titulares()
    );
  });


  // Ordena os titulares pela maior pontuação
  ordenar = computed(() => {

    const lista = [...this.titulares()];

    lista.sort((a, b) =>
      this.pontuacaoService.calcularPontos(b) -
      this.pontuacaoService.calcularPontos(a)
    );

    return lista;
  });


  // Retorna o melhor jogador da equipe
  mvp = computed((): Jogador | undefined => {
    return this.ordenar()[0];
  });

}
