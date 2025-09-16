import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-media',
  standalone: false,
  templateUrl: './media.html',
  styleUrl: './media.css'
})
export class Media {
  AC1: number = 0;
  AC2: number = 0;
  AG: number = 0;
  AF: number = 0;
  resultado: number = 0;

  constructor(private route: ActivatedRoute) {}

  calcularMedia(): void {
    this.resultado = (this.AC1*0.15 + this.AC2*0.30 + this.AG*0.10 + this.AF*0.45);
    if (this.resultado >= 5) {
      alert("Aprovado");
    } else {
      alert("Reprovado");
    }
  }

}
