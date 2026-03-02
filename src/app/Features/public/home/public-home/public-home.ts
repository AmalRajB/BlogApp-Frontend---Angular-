import { Component, inject } from '@angular/core';
import { BlogPostService } from '../../../Blogpost/services/blog-post-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-public-home',
  imports: [RouterLink],
  templateUrl: './public-home.html',
  styleUrl: './public-home.css',
})
export class PublicHome {
  blogpostservices = inject(BlogPostService)

  blogpostRef = this.blogpostservices.getallBlogposts();
  isLoading = this.blogpostRef.isLoading;
  RefResponse = this.blogpostRef.value;
}
