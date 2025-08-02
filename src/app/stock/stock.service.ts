import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface StockResponse {
  produto: any;
  estoqueBaixo: boolean;
  mensagem: string;
}

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private apiUrl = 'http://localhost:8081/api/estoque';

  constructor(private http: HttpClient) { }

  checkStock(productId: number): Observable<StockResponse> {
    return this.http.get<StockResponse>(`${this.apiUrl}/${productId}`);
  }
}