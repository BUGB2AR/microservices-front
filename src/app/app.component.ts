import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header>
      <h1>Gerenciamento de Produtos e Estoque</h1>
      <nav>
        <a routerLink="/products" routerLinkActive="active">Produtos</a>
        <a routerLink="/stock" routerLinkActive="active">Verificar Estoque</a>
      </nav>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    header { padding: 1rem; background-color: #f4f4f4; border-bottom: 1px solid #ddd; }
    h1 { margin: 0; }
    nav { margin-top: 10px; }
    nav a { margin-right: 15px; text-decoration: none; color: #337ab7; }
    nav a.active { font-weight: bold; color: #23527c; }
    main { padding: 20px; }
  `]
})
export class AppComponent {
  title = 'microservices-front';
}