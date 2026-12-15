import { Component, inject } from '@angular/core';
import { NgForOf } from '@angular/common';
import { CategoryService } from '../../../services/api/category.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-shop-by-category',
  imports: [NgForOf, RouterLink],
  templateUrl: './shop-by-category.component.html',
  styleUrl: './shop-by-category.component.css'
})
export class ShopByCategoryComponent {
  categories: { name: string; image: string }[] = [];
  constructor() {
    inject(CategoryService).getAll().subscribe(data => this.categories = data);
  }
}
