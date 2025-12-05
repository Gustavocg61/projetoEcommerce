import { Component, Input, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { Card } from '../card/card';

@Component({
  selector: 'app-card-list',
  imports: [Card],
  templateUrl: './card-list.html',
  styleUrl: './card-list.scss',
})
export class CardList {
  @Input() products!: Product[];
}
