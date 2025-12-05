import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';
import { CardList } from '../card-list/card-list';

@Component({
  selector: 'app-main-products',
  imports: [CardList],
  templateUrl: './main-products.html',
  styleUrl: './main-products.scss',
})
export class MainProducts {
  @Input() products!: Product[]
}
