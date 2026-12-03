# 🎮 ProFantasy CS2

Aplicação web desenvolvida em **Angular** para o gerenciamento de um *Fantasy Game* competitivo de **Counter-Strike 2 (CS2)**. O sistema permite cadastrar e gerenciar jogadores, organizar escalações entre titulares e reservas, calcular pontuações automaticamente com base no desempenho das partidas (Kills, Deaths e Assists) e acompanhar o ranking da equipe.

---

## 1. Domínio e Descrição

O **ProFantasy CS2** tem como objetivo simular a gestão estratégica de uma equipe de e-sports no cenário competitivo de Counter-Strike 2. Através da plataforma, o usuário pode:
* Cadastrar, editar, consultar e remover jogadores, vinculando-os às suas respectivas posições e equipes.
* Gerenciar a escalação ativa do time, alternando jogadores entre a **Equipe Titular** (limite máximo de 5 jogadores) e o **Banco de Reservas**.
* Acompanhar em tempo real a pontuação individual de cada atleta e a pontuação total acumulada pelo elenco titular.
* Visualizar o ranking geral dos jogadores com melhor desempenho.

---

## 2. Entidades, Atributos e Relacionamento (1:N)

A persistência de dados é realizada localmente no navegador utilizando **IndexedDB** através da biblioteca **Dexie.js**.

| Entidade | Atributos | Relacionamento |
| :--- | :--- | :--- |
| **Posição / Equipe** *(Entidade 1)* | `id`, `nome`, `sigla`, `descricao` | Uma posição/equipe pode estar vinculada a vários jogadores (**1:N**). |
| **Jogador** *(Entidade N)* | `id`, `nomeJogador`, `equipe`, `posicao`, `kills`, `deaths`, `assists`, `titular` | Cada jogador possui suas estatísticas de partida, vínculo com sua função/equipe e status de escalação. |

---

## 3. Funcionalidades Adicionais

Além das operações completas de CRUD (Criação, Leitura, Atualização e Remoção), o sistema conta com duas regras de negócio principais:

1. **Sistema de Cálculo de Pontuação (`PontuacaoService`):**
   * Calcula dinamicamente a pontuação de cada jogador com base em suas estatísticas em jogo (*Kills*, *Deaths* e *Assists*), refletindo automaticamente no somatório total da equipe titular na tela de escalação.
2. **Gestão Inteligente de Escalação (`JogadorService` / `EscalacaoService`):**
   * Permite mover jogadores entre o banco de reservas e o time titular com apenas um clique.
   * Implementa validação de regra de negócio que impede a escalação de mais de **5 jogadores titulares** simultaneamente, exibindo alertas visuais e barra de progresso em tempo real via **Angular Signals**.

---

## 4. Biblioteca Externa Utilizada

* **`@ngxpert/hot-toast`**: Utilizada para exibir notificações interativas e feedback visual imediato (*toasts* de sucesso, alerta e erro) durante o cadastro, edição, remoção e movimentação de jogadores na escalação.
* **Bootstrap & Bootstrap Icons**: Utilizados para a estilização responsiva da interface, cards, barras de progresso e ícones.

---

## 5. Tecnologias e Arquitetura

* **Angular** (Standalone Components, Signals, Computed Signals, Angular Router e Reactive Forms)
* **TypeScript**
* **Dexie.js** (Wrapper para IndexedDB)
* **Bootstrap 5** & **Bootstrap Icons**
* **@ngxpert/hot-toast**

---

## 6. Instruções de Execução

Siga os passos abaixo para executar o projeto localmente em sua máquina:

### Pré-requisitos
* **Node.js** instalado (versão 18 ou superior recomendada)
* **Angular CLI** instalado globalmente (`npm install -g @angular/cli`)

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/SEU-USUARIO/ProFantasyCS2-ProjetoFinalWeb.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd ProFantasyCS2-ProjetoFinalWeb
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   ng serve
   ```

5. **Acesse no navegador:**
   Abra o navegador e acesse `http://localhost:4200/`.

---

## 👨‍💻 Autor

Desenvolvido como Trabalho Final da disciplina de **Programação Web** – Curso Técnico em Informática para Internet.
