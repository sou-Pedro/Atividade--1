import { Component } from '@angular/core';

@Component({
  selector: 'app-massa',
  standalone: false,
  templateUrl: './massa.html',
  styleUrl: './massa.css'
})
export class Massa {
  peso: number = 0;
  altura: number = 0;
  imc: number | null = null;
  classificacao: string = '';

  calcularIMC(): void {
    if (this.altura <= 0 || this.peso <= 0) {
      alert('Por favor, insira valores válidos para peso e altura.');
      this.imc = null;
      this.classificacao = '';
      return;
    }

    this.imc = this.peso / (this.altura * this.altura);

    if (this.imc < 18.5) {
      this.classificacao = 'Abaixo do peso';
    } else if (this.imc >= 18.5 && this.imc <= 24.9) {
      this.classificacao = 'Peso normal';
    } else if (this.imc >= 25 && this.imc <= 29.9) {
      this.classificacao = 'Sobrepeso';
    } else if (this.imc >= 30 && this.imc <= 34.9) {
      this.classificacao = 'Obesidade grau I';
    } else if (this.imc >= 35 && this.imc <= 39.9) {
      this.classificacao = 'Obesidade grau II';
    } else {
      this.classificacao = 'Obesidade grau III';
    }
  }
}
