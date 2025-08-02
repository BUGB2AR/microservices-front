import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StockService, StockResponse } from './stock.service';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './stock.component.html',
  styleUrls: ['./stock.component.scss']
})
export class StockComponent {
  productId: number | null = null;
  stockResponse: StockResponse | null = null;
  errorMessage: string | null = null;

  constructor(private stockService: StockService) { }

  onCheckStock(): void {
    if (this.productId) {
      this.stockResponse = null;
      this.errorMessage = null;
      this.stockService.checkStock(this.productId).subscribe({
        next: (response) => {
          this.stockResponse = response;
        },
        error: (err) => {
          this.errorMessage = err.error.message || 'Erro na comunicação com o serviço de estoque.';
        }
      });
    }
  }
}