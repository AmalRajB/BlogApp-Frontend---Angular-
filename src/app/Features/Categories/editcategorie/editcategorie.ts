import { Component, effect, inject, input } from '@angular/core';
import { CategoryService } from '../services/category-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Addcategoryrequest, editCategoryrequest } from '../models/category.model';
import { Router } from '@angular/router';
import { ImageSelectorService } from '../../../shared/services/image-selector-service';

@Component({
  selector: 'app-editcategorie',
  imports: [ReactiveFormsModule],
  templateUrl: './editcategorie.html',
  styleUrl: './editcategorie.css',
})
export class Editcategorie {

  private router = inject(Router);

  constructor() {
    effect(() => {
      if (this.categoryservice.editcategorystatus() === 'success') {
        this.categoryservice.editcategorystatus.set('idle');
        this.router.navigate(['/admin/categories']);
      }
      if (this.categoryservice.editcategorystatus() === 'error') {
        this.categoryservice.editcategorystatus.set('idle');
        console.error('Failed to edit category');
      }

    })

  }

  id = input<string>();
  private categoryservice = inject(CategoryService);
  categoryserviceref = this.categoryservice.getCategoryById(this.id);
  categoryResponse = this.categoryserviceref.value;


  EditcategoryFormgroup = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(20)] }),
    UrlHandle: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),

  })

  get nameFormControl() {
    return this.EditcategoryFormgroup.controls.name;
  }
  get UrlHandleFormControl() {
    return this.EditcategoryFormgroup.controls.UrlHandle;
  }

  effctref = effect(() => {
    this.EditcategoryFormgroup.controls.name.patchValue(this.categoryResponse()?.name ?? '');
    this.EditcategoryFormgroup.controls.UrlHandle.patchValue(this.categoryResponse()?.urlhandle ?? '');
  })


  onSubmit() {

    const id = this.id();

    if (!this.EditcategoryFormgroup.valid || !id) {
      return;
    }

    const formrowvalue = this.EditcategoryFormgroup.getRawValue();
    const editCategoryRequestDto: editCategoryrequest = {
      name: formrowvalue.name,
      UrlHandle: formrowvalue.UrlHandle
    };

    this.categoryservice.editCategoryById(id, editCategoryRequestDto);

  }



  deletecategory(){
    const id = this.id();
    if (!id){
      return;
    }

    this.categoryservice.deletecategoryById(id).subscribe({
      next:()=>{
        this.router.navigate(['/admin/categories']);
      },
      error:()=>{
        console.error('Failed to delete category');
      }
    })

  }



}
