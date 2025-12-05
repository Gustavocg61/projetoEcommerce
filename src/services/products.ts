import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private srv: HttpClient){}

  search(): Observable<Product[]> {
    return this.srv.get<Product[]>(`https://fakestoreapi.com/products`)
  }

  searchByProduct(product: string): Observable<Product[]> {
    return this.srv.get<Product[]>(`https://fakestoreapi.com/products`)
      .pipe(
        map(products =>
          products.filter(p =>
            p.title.toLowerCase().includes(product.toLowerCase())
          )
        )
      )
  }

  
  searchById(id: number): void {
    console.log(`chegou no servico`)
    this.srv.get(`https://fakestoreapi.com/products/${id}`)
    .subscribe(r => console.log(r ))
  }

}
