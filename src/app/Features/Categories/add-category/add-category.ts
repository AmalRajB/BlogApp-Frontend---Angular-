import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { Addcategoryrequest } from '../models/category.model';
import { CategoryService } from '../services/category-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {

  private router = inject(Router);

  constructor() {
    effect(() => {
      if (this.categoryService.addcategorystatus() === 'success') {
        this.categoryService.addcategorystatus.set('idle'); 
        this.router.navigate(['/admin/categories']);
      }

      if (this.categoryService.addcategorystatus() === 'error') {
        console.log('error while adding category');
      }

    })
  }

  private categoryService = inject(CategoryService);

  AddcategoryFormgroup = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(20)] }),
    UrlHandle: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),

  })

  get nameFormControl() {
    return this.AddcategoryFormgroup.controls.name;
  }
  get UrlHandleFormControl() {
    return this.AddcategoryFormgroup.controls.UrlHandle;
  }

  onSubmit() {
    const addcategoryFormvalue = this.AddcategoryFormgroup.getRawValue();

    const addcategoryrequestDto: Addcategoryrequest = {
      name: addcategoryFormvalue.name,
      UrlHandle: addcategoryFormvalue.UrlHandle,
    };

    this.categoryService.addcategory(addcategoryrequestDto);


  }
}
