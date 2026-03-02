import { Component, effect, inject, input, signal } from '@angular/core';
import { BlogPostService } from '../services/blog-post-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MarkdownComponent } from 'ngx-markdown';
import { CategoryService } from '../../Categories/services/category-service';
import { updateBlogpost } from '../models/blog.model';
import { Router } from '@angular/router';
import { ImageSelector } from '../../../shared/component/image-selector/image-selector';
import { ImageSelectorService } from '../../../shared/services/image-selector-service';


@Component({
  selector: 'app-edit-blog',
  imports: [ReactiveFormsModule, MarkdownComponent],
  templateUrl: './edit-blog.html',
  styleUrl: './edit-blog.css',
})
export class EditBlog {

  id = input<string>('');

  editBlogServies = inject(BlogPostService);
  categoryService = inject(CategoryService)
  Imageselectorservice = inject(ImageSelectorService)

  router = inject(Router)
  private blogpostResourceref = this.editBlogServies.getBlogPostbyId(this.id);
  blogpostresponse = this.blogpostResourceref.value;

  private categoryRef = this.categoryService.getallcategories();
  categoryResponse = this.categoryRef.value;

  editBlogPostFormgroup = new FormGroup({

    Title: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(150)]
      }
    ),

    ShortDescription: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(5), Validators.maxLength(500)]
      }
    ),

    Contact: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(10)]
      }
    ),
    FeaturedImageUrl: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(150)]
      }
    ),
    Urlhandle: new FormControl<string>('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(150)]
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
        validators: [Validators.required, Validators.maxLength(100)]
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

  effectref = effect(() => {
    this.editBlogPostFormgroup.patchValue({
      Title: this.blogpostresponse()?.title,
      ShortDescription: this.blogpostresponse()?.shortDescription,
      Contact: this.blogpostresponse()?.contact,
      FeaturedImageUrl: this.blogpostresponse()?.featuredImageUrl,
      Urlhandle: this.blogpostresponse()?.urlhandle,
      PublishedDate: this.blogpostresponse()?.publishedDate
        ? new Date(this.blogpostresponse()!.publishedDate).toISOString().split('T')[0]
        : '',
      Author: this.blogpostresponse()?.author,
      IsVisible: this.blogpostresponse()?.isVisible,
      catogories: this.blogpostresponse()?.categories.map(x => x.id) || []
    });

  });



  selectedimageref = effect(()=>{
    const selectedImageUrl = this.Imageselectorservice.selectedimage();
    if(selectedImageUrl){
      this.editBlogPostFormgroup.patchValue({
        FeaturedImageUrl:selectedImageUrl
      })
    }
  })




  onSubmit() {

    const id = this.id();


    // while checking the update api occure soem error 


    // checking the  is reding

    // console.log('id',id)

    //  checking the form is valid

    // console.log(this.editBlogPostFormgroup.errors);
    // console.log(this.editBlogPostFormgroup.valid);


    // this if condition for checking that if ther is any validation error on the existing form content important

    // if (this.editBlogPostFormgroup.invalid) {
    //   Object.keys(this.editBlogPostFormgroup.controls).forEach(key => {
    //     const controlErrors = this.editBlogPostFormgroup.get(key)?.errors;
    //     if (controlErrors) {
    //       console.log(key, controlErrors);
    //     }
    //   });
    //   return;
    // }


    if (id && this.editBlogPostFormgroup.valid) {
      const formvalue = this.editBlogPostFormgroup.getRawValue();

      const UpdateBlogpostrequestDto: updateBlogpost = {

        Title: formvalue.Title,
        ShortDescription: formvalue.ShortDescription,
        Contact: formvalue.Contact,
        FeaturedImageUrl: formvalue.FeaturedImageUrl,
        Urlhandle: formvalue.Urlhandle,
        PublishedDate: formvalue.PublishedDate,
        IsVisible: formvalue.IsVisible,
        Author: formvalue.Author,
        categories: formvalue.catogories ?? []

      };

      this.editBlogServies.editBlogpost(id, UpdateBlogpostrequestDto)
        .subscribe({
          next: (response) => {
            this.router.navigate(['/admin/blogposts'])
          },
          error: () => {
            console.error('the updation is failed')
          }

        });
    }
  }

  deleteBlog(): void {
    const id = this.id();
    if (id == null) {
      return;
    }
    this.editBlogServies.deleteBlogpost(id).subscribe({
      next: () => {
        console.log("blog deleted")
        this.router.navigate(['/admin/blogposts'])
      },
      error: () => {
        console.error("something went wrong...!")
      }
    })

  }

  DisplayImageModel(){
    this.Imageselectorservice.displayImageSelector();

  }

}
