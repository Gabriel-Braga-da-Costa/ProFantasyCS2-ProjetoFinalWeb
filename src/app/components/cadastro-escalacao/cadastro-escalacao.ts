import { Component, inject } from '@angular/core';
import { EscalacaoService } from '../../services/escalacao-service';
import { ActivatedRoute, Router } from '@angular/router';
import { HotToastService } from '@ngxpert/hot-toast';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Escalacao } from '../../model/escalacao';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-cadastro-escalacao',
  styleUrl: './cadastro-escalacao.css',
  templateUrl: './cadastro-escalacao.html',
})
export class CadastroEscalacao {

  private escalacaoService = inject(EscalacaoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toast = inject(HotToastService);

  emEdicao = this.route.snapshot.paramMap.has('id');

  escalacaoId = Number(this.route.snapshot.paramMap.get('id'));

  formEscalacao = new FormGroup({
    nome: new FormControl('', Validators.required),
    nomeUsuario: new FormControl('', Validators.required),
    dataCriacao: new FormControl('', Validators.required)
  });

  constructor() {
    if (this.emEdicao) {
      this.escalacaoService.getEscalacao(this.escalacaoId)
        .then(escalacao => {
          if (escalacao) {
            this.formEscalacao.patchValue(escalacao);
          } else {
            this.toast.error('Escalação não encontrada');
            this.router.navigate(['/equipes']);
          }
        })
        .catch(() => {
          this.toast.error('Erro ao carregar escalação!');
          this.router.navigate(['/equipes']);
        })
    }
  }

  cadastrarEscalacao() {
    const novaEscalacao: Escalacao = {

      nome: this.formEscalacao.value.nome!,
      nomeUsuario: this.formEscalacao.value.nomeUsuario!,
      dataCriacao: this.formEscalacao.value.dataCriacao!
    };

    this.escalacaoService.addEscalacao(novaEscalacao)
      .then(() => {
        this.toast.success('Escalação cadastrada com sucesso!');
        this.router.navigate(['/equipes']);
      })
      .catch(() => {
        this.toast.error('Erro ao cadastrar escalação');
      });
  }

  atualizarEscalacao() {

    this.escalacaoService.atualizarEscalacao(
      this.escalacaoId,
      this.formEscalacao.value.nome!,
      this.formEscalacao.value.nomeUsuario!,
      this.formEscalacao.value.dataCriacao!
    )
      .then(resultado => {
        if (resultado) {
          this.toast.success('Escalação atualizada com sucesso!');

          this.router.navigate(['/equipes']);
        } else {
          this.toast.error('Não foi possível atualizar a eslacação');
        }
      })
      .catch(() => {
        this.toast.error('Erro ao atualizar escalação');
      })
  }

  salvar() {
    if (this.formEscalacao.invalid) {
      return;
    }

    if (this.emEdicao) {
      this.atualizarEscalacao();
    } else {
      this.cadastrarEscalacao();
    }
  }

  cancelar() {
    this.router.navigate(['/equipes']);
  }

}
