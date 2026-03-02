import { category } from "../../Categories/models/category.model";

export interface addblogaddrequest {
    Title:string;
    ShortDescription:string;
    Contact:string;
    FeaturedImageUrl:string;
    Urlhandle:string;
    PublishedDate:string;
    IsVisible:boolean;
    Author:string;
    category:string[];
}

export interface blogPost {
    id:string;
    title:string;
    shortDescription:string;
    contact:string;
    featuredImageUrl:string;
    urlhandle:string;
    publishedDate:string;
    isVisible:boolean;
    author:string;
    categories:category[];
}

export interface updateBlogpost {
    Title:string;
    ShortDescription:string;
    Contact:string;
    FeaturedImageUrl:string;
    Urlhandle:string;
    PublishedDate:string;
    IsVisible:boolean;
    Author:string;
    categories:string[];

}