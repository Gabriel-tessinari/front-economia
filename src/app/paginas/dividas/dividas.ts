import { CurrencyPipe } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { FormularioPessoaComponent } from "./componentes/formulario-pessoa/formulario-pessoa";
import { DividaDetalhe } from "./divida-detalhe.model";
import { DividasService } from "./dividas.service";

@Component({
  selector: "app-dividas",
  imports: [CurrencyPipe, FormularioPessoaComponent],
  templateUrl: "./dividas.html",
  styleUrl: "./dividas.css",
})
export class Dividas implements OnInit {
  private dividasService = inject(DividasService);
  listaDividas: DividaDetalhe[] = [];

  ngOnInit(): void {
    this.carregarDividas();
  }

  carregarDividas(): void {
    this.dividasService.getResumoDividas().subscribe({
      next: (dados) => {
        this.listaDividas = dados;
        console.log(
          "Dados de dívidas carregados com sucesso:",
          this.listaDividas
        );
      },
      error: (erro) => {
        console.error("Erro ao buscar o resumo de dívidas do BFF:", erro);
      },
    });
  }

  verDetalhes(id: number): void {
    alert(`Ação: Visualizar detalhes do devedor com ID: ${id}`);
  }

  excluirPessoa(id: number): void {
    alert(`Ação: Excluir devedor com ID: ${id}`);
  }

  onSalvarPessoa(evento: {
    acao: "CADASTRAR" | "EDITAR";
    id?: number;
    nome: string;
  }): void {
    if (evento.acao === "CADASTRAR") {
      console.log("Disparar POST para o BFF com o nome:", evento.nome);
    } else {
      console.log(
        `Disparar PUT/PATCH para o BFF no ID ${evento.id} com o novo nome:`,
        evento.nome
      );
    }

    this.carregarDividas();
  }

  get totalGeralDevido(): number {
    return this.listaDividas.reduce((soma, item) => soma + item.totalDevido, 0);
  }

  get totalGeralPago(): number {
    return this.listaDividas.reduce((soma, item) => soma + item.totalPago, 0);
  }

  get saldoGeral(): number {
    return this.listaDividas.reduce((soma, item) => soma + item.saldo, 0);
  }
}
