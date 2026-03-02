import { Routes } from '@angular/router';
import { CategorieList } from './Features/Categories/categorie-list/categorie-list';
import { AddCategory } from './Features/Categories/add-category/add-category';
import { Editcategorie } from './Features/Categories/editcategorie/editcategorie';
import { BlogpostList } from './Features/Blogpost/blogpost-list/blogpost-list';
import { AddBlogpost } from './Features/Blogpost/add-blogpost/add-blogpost';
import { EditBlog } from './Features/Blogpost/edit-blog/edit-blog';
import { PublicHome } from './Features/public/home/public-home/public-home';
import { SingleBlog } from './Features/public/blogpage/single-blog/single-blog';

export const routes: Routes = [
    {
        path: 'admin/categories',
        component:CategorieList
    },
    {
        path: 'admin/categories/add',
        component: AddCategory
    },
    {
        path:'admin/categories/edit/:id',
        component:Editcategorie
    },
    {
        path:'admin/blogposts',
        component:BlogpostList
    },
    {
        path:'admin/blogposts/add',
        component:AddBlogpost
    },
    {
        path:'admin/blogposts/edit/:id',
        component:EditBlog
    },
    {
        path:'',
        component:PublicHome
    },
       {
        path:'admin/blogdetails/:url',
        component:SingleBlog
    },

];
