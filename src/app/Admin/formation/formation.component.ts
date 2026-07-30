import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Modal } from 'bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Category } from 'src/app/models/Category';
import { Formation } from 'src/app/models/Formation';
import { CategoryService } from 'src/app/services/category.service';
import { FormationService } from 'src/app/services/formation.service';
declare  var $: any
@Component({
  selector: 'app-formation',
  templateUrl: './formation.component.html',
  styleUrls: ['./formation.component.css']
})
export class FormationComponent implements OnInit {
  categorys: Category[] = [];
  formations: Formation[] = [];
  formationForm!: FormGroup;
  selectedImage: File | null = null;
  imageUrl: string | null= null;
  photo: string | null= null;
  selectedFormationId: String | null = null;
  private modalInstance!: Modal;
  filteredFormation: Formation[] = [];
  page = 1;
  pageSize = 3;
  count = 0;
  pageSizes = [3, 6, 9];
  constructor(private categoryservice: CategoryService, private formationserv: FormationService,private fb:FormBuilder, private toastr:ToastrService) {}

  ngOnInit(): void {


    this.getallcategory();
    this.getFormation();
    this.formationForm = this.fb.group({
      _id: [''],
      name: [''],
      description: [''],
      category: [''],
      image: [null,''],
      prix: [''],
      level: ['tous le niveaux']
    });
  }
  handlePageChange(event: number): void {
    this.page = event;
  }
  handlePageSizeChange(event: any): void {
    this.pageSize =event.target.value;
    this.page = 1;
    this.getFormation();
  }

  getallcategory() {
    this.categoryservice.getCategory().subscribe({
      next: (data) => {
        this.categorys = data;
        console.log(data);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  getFormation(): void {
    this.formationserv.getallformation().subscribe({
      next: (data) => {
        this.formations = data;
        this.filteredFormation = data;
        console.log(this.formations)
      this.formations.forEach((formation) => {

          formation.image = `http://localhost:3000/uploads/${formation.image.path.split('\\').pop()}`;

        });
       // this.photo = this.imageUrl;


      },
      error: (error) => {
        console.log('Error fetching formations:', error);
      }
    });
  }
   // Handle file selection
   onImageSelected(event: any): void {
    this.selectedImage = event.target.files[0];
    if (this.selectedImage) {
      this.formationForm.patchValue({ image: this.selectedImage });
    }
  }
 onSubmit(): void {
    if (this.formationForm.invalid) {
      this.toastr.warning('Please fill in all required fields.');
      return;
    }

    // Prepare FormData
    const formData = new FormData();
    formData.append('name', this.formationForm.value.name);
    formData.append('description', this.formationForm.value.description);
    formData.append('category', this.formationForm.value.category);
    formData.append('prix', this.formationForm.value.prix);
    formData.append('level', this.formationForm.value.level);
    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }

    // Call the service to add formation
    this.formationserv.addFormations(formData).subscribe({
      next: (data) => {
        this.toastr.success('Formation added successfully!');
        this.formationForm.reset();
        $('#formationModal').modal('hide');
        window.location.reload();
      },
      error: (error) => {
        console.error('Error adding formation:', error);
        this.toastr.error('Error adding formation.');
      }
    });
  }
      //delet formation
      deleteFormation(formation: any): void {
        if (confirm('Are you sure you want to delete this formation?')) {
          this.formationserv.deleteFormation(formation.id).subscribe({
            next: (data) => {
              this.toastr.success('Formation deleted successfully!');
              this.formations = this.formations.filter((f) => f._id !== formation.id);
            },
            error: (error) => {
              console.error('Error deleting formation:', error);
              this.toastr.error('Error deleting formation.');
            }
          });
        }
      }
// 🛑 Show the modal and set the selected formation ID
openDeleteModal(id: String) {
  this.selectedFormationId = id;
  const modalElement = document.getElementById('deleteConfirmationModal');

  if (modalElement) {
    this.modalInstance = new Modal(modalElement);
    this.modalInstance.show();
  }
}
confirmDelete() {
  if (!this.selectedFormationId) return;

  this.formationserv.deleteFormation(this.selectedFormationId).subscribe({
    next: () => {
      this.toastr.success('Formation deleted successfully!');
      this.selectedFormationId = null;
      this.modalInstance.hide();
      window.location.reload();
    },
    error: (error) => {
      console.error('Error deleting formation:', error);
      this.toastr.error('Error deleting formation.');
    }
  });
}
openUpdateModal(id: String): void {
  this.selectedFormationId = id;
  this.formationserv.getFormationById(id).subscribe({
    next: (data) => {
      this.formationForm.patchValue({
        _id: data._id,
        name: data.name,
        description: data.description,
        category: data.category._id,
        prix: data.prix
      });

      const modalElement = document.getElementById('upcategoryModal');
      if (modalElement) {
        this.modalInstance = new Modal(modalElement);
        this.modalInstance.show();
      }
    },
    error: (error) => {
      console.error('Error fetching formation:', error);
      this.toastr.error('Error fetching formation details.');
    }
  });
}
onUpdateSubmit(): void {
  if (this.formationForm.invalid) {
    this.toastr.warning('Please fill in all required fields.');
    return;
  }

  let updateData: any;

  // If an image is selected, use FormData; otherwise, use JSON
  if (this.selectedImage) {
    const formData = new FormData();
    formData.append('name', this.formationForm.value.name);
    formData.append('description', this.formationForm.value.description);
    formData.append('category', this.formationForm.value.category); // Ensure category is a string ID
    formData.append('prix', this.formationForm.value.prix.toString()); // Convert number to string
    formData.append('image', this.selectedImage);

    updateData = formData;
  } else {
    // Send JSON if no image is selected
    updateData = {
      name: this.formationForm.value.name,
      description: this.formationForm.value.description,
      category: this.formationForm.value.category,
      prix: this.formationForm.value.prix
    };
  }

  // Call the service to update the formation
  this.formationserv.updateFormation(this.selectedFormationId!, updateData).subscribe({
    next: (data) => {
      this.toastr.success('Formation updated successfully!');

      // Close modal & Reset form
      this.formationForm.reset();
      if (this.modalInstance) {
        this.modalInstance.hide();
        window.location.reload();
      }

      this.getFormation();
    },
    error: (error) => {
      console.error('Error updating formation:', error);
      this.toastr.error('Error updating formation.');
    }
  });
}

onSearch(event: Event): void {
  const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
  if (!searchTerm) {
    this.filteredFormation = this.formations;
    return;
  }

  this.filteredFormation = this.formations.filter((formation) => {
    const categoryName = formation.category?.name || '';
    return (
      formation.name.toLowerCase().includes(searchTerm) ||
      categoryName.toLowerCase().includes(searchTerm)
    );
  });
}




}



