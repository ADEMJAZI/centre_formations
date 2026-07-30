import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Category } from 'src/app/models/Category';
import { CategoryService } from 'src/app/services/category.service';
import { ToastrService } from 'ngx-toastr';
declare  var $: any
@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {

  categories: Category[] = [];
  category = new Category();
  filteredCategories: Category[] = [];
  categoryform!: FormGroup;
    page = 1;
  pageSize = 3;
  count = 0;
  pageSizes = [3, 6, 9];
 constructor(private categoryserv:CategoryService, private fb:FormBuilder, private toastr:ToastrService) {}
 ngOnInit(): void {
  this.getallcategory();
  this.categoryform = this.fb.group({
    name: ['', [Validators.required]],
    description: ['', [Validators.required]]
  });
}
  handlePageChange(event: number): void {
    this.page = event;
  }
  handlePageSizeChange(event: any): void {
    this.pageSize =event.target.value;
    this.page = 1;
    this.getallcategory();
  }

getallcategory() {
  this.categoryserv.getCategory().subscribe({
    next: (data) => {
      this.categories = data;
      this.filteredCategories = data;
      console.log(data);
    },
    error: (error) => {
      console.log(error);
    }
  });
}

  addCategory(): void {
    if (this.categoryform.valid) {
      this.categoryserv.aadCaregorie(this.categoryform.value).subscribe({
        next: (response) => {
          console.log('Category added successfully', response);
          this.getallcategory();
          this.toastr.success('Category added successfully');
          $('#categoryModal').modal('hide');
          window.location.reload();
        },
        error: (error) => {
          console.log(error);
          this.toastr.error('Error while adding category');
        }
      });
    }
  }
  deletCategory(id:String){
    this.categoryserv.deleteCategory(id).subscribe({
      next: (response) => {
        console.log('Category deleted successfully', response);
        this.getallcategory();
        this.toastr.success('Category deleted successfully');
      },
      error: (error) => {
        console.log(error);
        this.toastr.error('Error while deleting category');
      }
    });
  }
  updateCategory(){
    this.categoryserv.updateCategory(this.category._id,this.category).subscribe({
      next: (response) => {
        console.log('Category updated successfully', response);
        this.getallcategory();
        this.toastr.success('Category updated successfully');
        $('#upcategoryModal').modal('hide');
        window.location.reload();
      },
      error: (error) => {
        console.log(error);
        this.toastr.error('Error while updating category');
      }
    });
  }
  editCategory(category:Category){
    this.categoryform.patchValue({
      name:category.name,
      description:category.description
    });
  }
  getCategoryById(id:String){
    this.categoryserv.getCategoryById(id).subscribe({
      next: (response) => {
          this.category = response;
      },
      error: (error) => {
        console.log(error);
        this.toastr.error('Error while fetching category');
      }
    });
  }
  onSearch(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
    if (!searchTerm) {
      this.filteredCategories = this.categories;
      return;
    }
    this.filteredCategories = this.categories.filter(
      (category) =>
        category.name.toLowerCase().includes(searchTerm) ||
        category.description.toLowerCase().includes(searchTerm)
    );
  }

}
