import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Output } from "@angular/core";
import { DividaDetalhe } from "../../divida-detalhe.model";

@Component({
  selector: "app-formulario-pessoa",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./formulario-pessoa.html",
  styles: [
    `
      .card-label {
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--on-surface-variant);
      }
    `,
  ],
})
export class FormularioPessoaComponent {
  @Output() salvar = new EventEmitter<{
    acao: "CADASTRAR" | "EDITAR";
    id?: number;
    nome: string;
  }>();

  exibirFormulario = false;
  novoNome = "";

  modoEdicao = false;
  idPessoaEdicao?: number;

  abrir(pessoa?: DividaDetalhe): void {
    this.exibirFormulario = true;

    if (pessoa) {
      this.modoEdicao = true;
      this.idPessoaEdicao = pessoa.id;
      this.novoNome = pessoa.nome;
    } else {
      this.modoEdicao = false;
      this.idPessoaEdicao = undefined;
      this.novoNome = "";
    }
  }

  fechar(): void {
    this.exibirFormulario = false;
    this.novoNome = "";
    this.modoEdicao = false;
    this.idPessoaEdicao = undefined;
  }

  atualizarNome(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.novoNome = input.value;
  }

  salvarPessoa(): void {
    if (!this.novoNome.trim()) {
      alert("Por favor, preencha o nome da pessoa.");
      return;
    }

    this.salvar.emit({
      acao: this.modoEdicao ? "EDITAR" : "CADASTRAR",
      id: this.idPessoaEdicao,
      nome: this.novoNome.trim(),
    });

    this.fechar();
  }
}
