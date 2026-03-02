import { Component, inject, input, signal } from '@angular/core';
import { BlogPostService } from '../../../Blogpost/services/blog-post-service';
import { DatePipe } from '@angular/common';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-single-blog',
  imports: [DatePipe, MarkdownComponent],
  templateUrl: './single-blog.html',
  styleUrl: './single-blog.css',
})
export class SingleBlog {

  url = input<string>(null!);

  blogservices = inject(BlogPostService)

  blogRef = this.blogservices.getBlogPostbyUrl(this.url);

  isLoading = this.blogRef.isLoading;

  Blogresponse = this.blogRef.value;

}
