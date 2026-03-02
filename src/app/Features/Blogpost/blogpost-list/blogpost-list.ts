import { Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogPostService } from '../services/blog-post-service';

@Component({
  selector: 'app-blogpost-list',
  imports: [RouterLink],
  templateUrl: './blogpost-list.html',
  styleUrl: './blogpost-list.css',
})
export class BlogpostList {
  
  blogpostService = inject(BlogPostService);

  getallblogpostref = this.blogpostService.getallBlogposts();
  isLoading = this.getallblogpostref.isLoading;
  error = this.getallblogpostref.error;
  values = this.getallblogpostref.value;

}
