import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Product, ProductService } from './product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, CommonModule, CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  selectedProduct: Product = this.createEmptyProduct();

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  createEmptyProduct(): Product {
    return {
      nome: '',
      descricao: '',
      preco: 0,
      quantidadeEmEstoque: 0,
      limiteMinimoEstoque: 0
    };
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
    });
  }

  onSelectProduct(product: Product): void {
    this.selectedProduct = { ...product };
  }

  onSubmit(): void {
    if (this.selectedProduct.id) {
      this.productService.updateProduct(this.selectedProduct.id, this.selectedProduct).subscribe(() => {
        this.loadProducts();
        this.selectedProduct = this.createEmptyProduct();
      });
    } else {
      this.productService.createProduct(this.selectedProduct).subscribe(() => {
        this.loadProducts();
        this.selectedProduct = this.createEmptyProduct();
      });
    }
  }

  onDelete(id: number): void {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }

  onCancel(): void {
    this.selectedProduct = this.createEmptyProduct();
  }
}