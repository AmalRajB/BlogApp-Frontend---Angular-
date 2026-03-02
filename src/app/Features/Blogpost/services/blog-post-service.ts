import { inject, Injectable, Input, InputSignal } from '@angular/core';
import { addblogaddrequest, blogPost, updateBlogpost } from '../models/blog.model';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class BlogPostService {

  http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  createBlogpost(data: addblogaddrequest): Observable<blogPost> {
    return this.http.post<blogPost>(`${this.baseUrl}/api/Blogposts`, data);

  }

  getallBlogposts(): HttpResourceRef<blogPost[] | undefined> {

    return httpResource<blogPost[]>(() => `${this.baseUrl}/api/Blogposts`);
  }

  getBlogPostbyId(id: InputSignal<string>) : HttpResourceRef<blogPost | undefined> {
    return httpResource<blogPost>(()=> `${this.baseUrl}/api/Blogposts/${id()}`);  
  }

  getBlogPostbyUrl(urlhandle: InputSignal<string>) : HttpResourceRef<blogPost | undefined> {
    return httpResource<blogPost>(()=> `${this.baseUrl}/api/Blogposts/${urlhandle()}`);  
  }

  editBlogpost (id: string , body: updateBlogpost): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/api/Blogposts/${id}`,body)
  }

  deleteBlogpost(id: string) : Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/api/Blogposts/${id}`)
  }
}
 