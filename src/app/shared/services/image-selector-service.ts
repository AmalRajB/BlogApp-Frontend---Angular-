import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { BlogImage } from '../models/image.model';

@Injectable({
  providedIn: 'root',
})


export class ImageSelectorService {
  showImageSelector = signal<boolean>(false);
  selectedimage = signal<string|null>(null)
  http = inject(HttpClient)
  private baseUrl = environment.baseUrl;


 displayImageSelector(){
  this.showImageSelector.set(true)
 }
 closeImageselector(){
  this.showImageSelector.set(false)
 }


 uploadFileImage(file:File,filename:string,title:string): Observable<BlogImage>{
  const formData = new FormData();
    formData.append('file',file);
    formData.append('filename',filename);
    formData.append('title',title);

    return this.http.post<BlogImage>(`${this.baseUrl}/api/BlogImage`,formData);
  
 }
   getallimages(id: WritableSignal<string | undefined>) : HttpResourceRef<BlogImage[] | undefined>  {
    return httpResource<BlogImage[]>(() => {
      id();
      return `${this.baseUrl}/api/BlogImage`;
    });
  }

  selectimage(imageurl:string){
    this.selectedimage.set(imageurl);
    this.closeImageselector();
  }




}
