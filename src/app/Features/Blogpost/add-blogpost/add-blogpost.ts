import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogPostService } from '../services/blog-post-service';
import { Router } from '@angular/router';
import { addblogaddrequest } from '../models/blog.model';
import { MarkdownComponent } from 'ngx-markdown';
import { CategoryService } from '../../Categories/services/category-service';
import { category } from '../../Categories/models/category.model';
import { ImageSelectorService } from '../../../shared/services/image-selector-service';

@Component({
  selector: 'app-add-blogpost',
  imports: [ReactiveFormsModule,MarkdownComponent],
  templateUrl: './add-blogpost.html',
  styleUrl: './add-blogpost.css',
})
export class AddBlogpost {

  blogpostService = inject(BlogPostService);
  categoryServices = inject(CategoryService);
  imageselectorService = inject(ImageSelectorService)


  selectedimageref = effect(()=>{
    const selectedImageUrl = this.imageselectorService.selectedimage();
    if(selectedImageUrl){
      this.addNewBlogPostFormgroup.patchValue({
        FeaturedImageUrl:selectedImageUrl
      })
    }
  })


  router = inject(Router);
  private categoryResourceref = this.categoryServices.getallcategories();
  categoryResponse = this.categoryResourceref.value;


  addNewBlogPostFormgroup = new FormGroup({

    Title: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(50)]
      }
    ),

    ShortDescription: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(20), Validators.maxLength(300)]
      }
    ),

    Contact: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(50)]
      }
    ),
    FeaturedImageUrl: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(100)]
      }
    ),
    Urlhandle: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(100)]
      }
    ),
    PublishedDate: new FormControl<string>((new Date().toISOString().split('T')[0]),
      {
        nonNullable: true,
        validators: [Validators.required]
      }
    ),
    Author: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(50)]
      }
    ),
    IsVisible: new FormControl<boolean>(true,
      {
        nonNullable: true,
        validators: [Validators.required]
      }
    ),
    catogories: new FormControl<string[]>([])
  })

  onSubmit() {
    const formrowvalues = this.addNewBlogPostFormgroup.getRawValue();


    const requestDto: addblogaddrequest = {
      Title: formrowvalues.Title,
      ShortDescription: formrowvalues.ShortDescription,
      Contact: formrowvalues.Contact,
      FeaturedImageUrl: formrowvalues.FeaturedImageUrl,
      Urlhandle: formrowvalues.Urlhandle,
      PublishedDate: new Date(formrowvalues.PublishedDate).toISOString().split('T')[0],
      Author: formrowvalues.Author,
      IsVisible: formrowvalues.IsVisible,
      category:formrowvalues.catogories ?? []
    };

    this.blogpostService.createBlogpost(requestDto).subscribe({
      next: () => {
        this.router.navigateByUrl('/admin/blogposts');

      },
      error: (error) => {
        console.error('Error creating blog post:', error);
      }
    })

  }





  





}