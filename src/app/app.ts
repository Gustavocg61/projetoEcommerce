import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "../components/header/header";
import { MainProducts } from "../components/main-products/main-products";
import { Product } from '../models/product';
import { ProductService } from '../services/products';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, MainProducts],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  products!: Product[];

  constructor(private srv: ProductService){}

  searchByProduct(event: any): void {
    this.srv.searchByProduct(event).subscribe(resultado => this.products = resultado)
  }

  searchById(id: number): void {
    this.srv.searchById(id)
  }

  search(): void {
    this.srv.search().subscribe(resultado => this.products = resultado)
  }

  ngOnInit(): void {
    this.search()
  }
}
