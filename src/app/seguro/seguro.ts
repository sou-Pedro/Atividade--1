import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-seguro',
  standalone: false,
  templateUrl: './seguro.html',
  styleUrl: './seguro.css'
})
export class Seguro {
nome: string = '';
sexo: string = '';
idade: number = 0;
valorAutomovel: number = 0;
valorApolice: number | null = null;

  calcularApolice(): void {
    if (this.sexo.toLowerCase() === 'masculino') {
      if (this.idade <= 25) {
        this.valorApolice = this.valorAutomovel * 0.15;
      } else {
        this.valorApolice = this.valorAutomovel * 0.10;
      }
    } else if (this.sexo.toLowerCase() === 'feminino') {
      this.valorApolice = this.valorAutomovel * 0.08;
    } else {
      alert('Por favor, selecione um sexo válido.');
      this.valorApolice = null;
    }
  }
}


