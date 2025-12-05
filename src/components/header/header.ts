import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Search } from "../search/search";

@Component({
  selector: 'app-header',
  imports: [Search],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

@Output() product = new EventEmitter<string>();
  
  value = ``;

  searchByProduct(product: string): void {
    this.product.emit(product)
  }

}
