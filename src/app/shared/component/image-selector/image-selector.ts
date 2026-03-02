import { Component, inject, signal } from '@angular/core';
import { ImageSelectorService } from '../../services/image-selector-service';
import { FormControl, FormGroup, ɵInternalFormsSharedModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { BlogImage } from '../../models/image.model';


@Component({
  selector: 'app-image-selector',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './image-selector.html',
  styleUrl: './image-selector.css',
})
export class ImageSelector {

  private imageselectorService = inject(ImageSelectorService)
  id = signal<string | undefined>(undefined);
  imageRef = this.imageselectorService.getallimages(this.id)
  isLoading = this.imageRef.isLoading;
  images = this.imageRef.value;


  showimageselector = this.imageselectorService.showImageSelector.asReadonly();

  closeimageselector(){
    this.imageselectorService.closeImageselector();
  }

  imageselectorForm = new FormGroup({
    file: new FormControl<File | null | undefined>(null, 
      {nonNullable:true}
    ),
    filename: new FormControl<string>("",{
      nonNullable:true,validators:[Validators.maxLength(50),Validators.required]
    }),
    title: new FormControl<string>("",
      {
        nonNullable:true,validators:[Validators.maxLength(20),Validators.required]
      }
    )
    })


    onSubmit(){

      const formvalues = this.imageselectorForm.getRawValue()

      this.imageselectorService.uploadFileImage(formvalues.file!,
        formvalues.filename,
        formvalues.title).subscribe({
          next:(response)=>{
            console.log(response)
            this.id.set(response.id)
            this.imageselectorForm.reset();

          },
          error:()=>{
            console.log('something went wrong !')
          }
        });

    }

    onFileSelected(event:Event){
      const input = event.target as HTMLInputElement;
      if(!input.files || input.files.length ==0 ){
        return;
      }
      const file = input.files[0];
      this.imageselectorForm.patchValue({
        file:file
      });

    }

    onSelectImage(image:BlogImage){
      this.imageselectorService.selectimage(image.url)
    }

}
