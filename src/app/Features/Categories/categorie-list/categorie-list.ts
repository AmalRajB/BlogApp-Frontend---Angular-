import { Component, inject } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CategoryService } from '../services/category-service';

@Component({
  selector: 'app-categorie-list',
  imports: [RouterLink],
  templateUrl: './categorie-list.html',
  styleUrl: './categorie-list.css',
})
export class CategorieList {
  private categoryServices = inject(CategoryService);
  private getAllcategoryref = this.categoryServices.getallcategories();

  isLoading = this.getAllcategoryref.isLoading;
  isError = this.getAllcategoryref.error;
  values = this.getAllcategoryref.value;

}
