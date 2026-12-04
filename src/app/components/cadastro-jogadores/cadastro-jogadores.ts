import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JogadorService } from '../../services/jogador-service';
import { Jogador } from '../../model/jogador';
import { Posicao } from '../../model/posicao';
import { HotToastService } from '@ngxpert/hot-toast';
import { EscalacaoService } from '../../services/escalacao-service';

@Component({
  selector: 'app-cadastro-jogadores',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-jogadores.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './cadastro-jogadores.css',
})
export class CadastroJogadores {

  private escalacaoService = inject(EscalacaoService);
  private jogadorService = inject(JogadorService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toast = inject(HotToastService);

  escalacoes = this.escalacaoService.escalacoes;

  emEdicao = this.route.snapshot.paramMap.has('id');
  jogadorId = Number(this.route.snapshot.paramMap.get('id'));

  posicoes = Object.values(Posicao);

  formJogador = new FormGroup({
    nomeJogador: new FormControl('', Validators.required),
    equipe: new FormControl('', Validators.required),
    posicao: new FormControl('', Validators.required),
    kills: new FormControl(0, [Validators.required, Validators.min(0)]),
    deaths: new FormControl(0, [Validators.required, Validators.min(0)]),
    assists: new FormControl(0, [Validators.required, Validators.min(0)]),
    escalacaoId: new FormControl(0, Validators.required),
    titular: new FormControl(false, Validators.required)
  });

  cancelar() {
    this.router.navigate(['/']);
  }

  cadastrarJogador() {
    let novoJogador: Jogador = {
      nomeJogador: this.formJogador.value.nomeJogador!,
      equipe: this.formJogador.value.equipe!,
      posicao: this.formJogador.value.posicao!,
      kills: this.formJogador.value.kills!,
      deaths: this.formJogador.value.deaths!,
      assists: this.formJogador.value.assists!,
      escalacaoId: this.formJogador.value.escalacaoId!,
      titular: false
    };

    this.jogadorService.addJogador(novoJogador).then(() => {
      this.formJogador.reset();

      this.toast.success('Jogador cadastrado com sucesso!');

      this.router.navigate(['/escalacoes']);
    })

  }

  atualizarJogador() {
    this.jogadorService.atualizarJogador(
      this.jogadorId,
      this.formJogador.value.nomeJogador!,
      this.formJogador.value.equipe!,
      this.formJogador.value.posicao!,
      this.formJogador.value.kills!,
      this.formJogador.value.deaths!,
      this.formJogador.value.assists!,
      this.formJogador.value.escalacaoId!,
      this.formJogador.value.titular!
    ).then(() => {
      this.router.navigate(['/']);
    })
  }

  salvar() {
    if (this.formJogador.valid) {
      if (this.emEdicao) {
        this.atualizarJogador();

      } else {
        this.cadastrarJogador();
      }
    }
  }

  constructor() {
    if (this.emEdicao) {
      this.jogadorService.getJogador(this.jogadorId).then(jogador => {

        if (jogador) {
          this.formJogador.patchValue(jogador);

        } else {
          this.router.navigate(['/']);
        }
      });
    }
  }
}
