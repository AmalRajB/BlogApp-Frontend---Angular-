import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { Addcategoryrequest, category, editCategoryrequest } from '../models/category.model';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService { 
  private http = inject(HttpClient);
  private baseUrl = environment.baseUrl;

  addcategorystatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  editcategorystatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');


  addcategory(category: Addcategoryrequest) {
    this.addcategorystatus.set('loading');
    this.http.post<void>(`${this.baseUrl}/api/Categories`, category).subscribe({
      next: () => {
        this.addcategorystatus.set('success');
      },
      error: () => {
        this.addcategorystatus.set('error');
      }
    });
  }

  getallcategories() {
    return httpResource<category[]>(() => `${this.baseUrl}/api/Categories`);
  }

  getCategoryById(id: InputSignal<string | undefined>) {
    return httpResource<category>(() => `${this.baseUrl}/api/Categories/${id()}`);
  }
  editCategoryById(id: string, editCategoryRequestDto: editCategoryrequest) {
    
    this.editcategorystatus.set('loading');

    this.http.put<void>(`${this.baseUrl}/api/Categories/${id}`, editCategoryRequestDto).subscribe({
      next: () => {
        this.editcategorystatus.set('success');
      },
      error: () => {
        this.editcategorystatus.set('error');
      }
    });
  }

  // method 2 implement executing the subscribe in the component instead of the service

  deletecategoryById(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/Categories/${id}`);

}

}
