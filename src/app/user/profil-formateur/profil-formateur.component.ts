import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Formation } from 'src/app/models/Formation';
import { AuthService } from 'src/app/services/auth.service';
import { FormateurService } from 'src/app/services/formateur.service';

@Component({
  selector: 'app-profil-formateur',
  templateUrl: './profil-formateur.component.html',
  styleUrls: ['./profil-formateur.component.css']
})
export class ProfilFormateurComponent implements OnInit {
  user: any;
  formations: Formation[] = [];
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private authes: AuthService,
    private formsr: FormateurService,
    private toastr: ToastrService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    const savedUser = this.authes.getUser();
    if (savedUser && savedUser.user) {
      this.user = savedUser.user;
      this.getformationbyformateurId(this.user._id);
    }
  }
    passwordForm = this.fb.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[0-9])(?=.*[!@#$%^&*])/)]],
    confirmPassword: ['', Validators.required]
  });



  updateFormateur() {
    this.formsr.updateFormateur(this.user._id, this.user).subscribe({
      next: (response) => {
        window.localStorage.setItem('auth-user', JSON.stringify({ user: response }));
        this.toastr.success('Profil mis à jour avec succès');

        // Close modal manually
        const modal = $('#updateProfileModal');
        if (modal.length) {
          modal.modal('hide');
        }

        setTimeout(() => {
          modal.removeClass('show');
          $('body').removeClass('modal-open');
          $('.modal-backdrop').remove();
        }, 300);
      },
      error: (error) => {
        console.error(error);
        this.toastr.error('Erreur lors de la mise à jour du profil');
      }
    });
  }

  getformationbyformateurId(formateurId: String): void {
    this.formsr.getformationsByFormateurId(formateurId).subscribe({
      next: (data) => {
        this.formations = data;
        this.formations.forEach((formation) => {
          if (formation.image && formation.image.path) {
            formation.image = `http://localhost:3000/uploads/${formation.image.path.split('\\').pop()}`;
          }
        });
      },
      error: (error) => {
        console.log('Error fetching formations:', error);
      }
    });
  }

  selectedCvFile: File | null = null;

onCvFileSelected(event: any) {
  this.selectedCvFile = event.target.files[0];
}

uploadCv() {
  if (!this.selectedCvFile) {
    return;
  }

  this.formsr.updateCv(this.user._id, this.selectedCvFile).subscribe({
    next: (res) => alert("CV updated successfully"),
    error: (err) => console.error("Error uploading CV", err)
  });
}




}
