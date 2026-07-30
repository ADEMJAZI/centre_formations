import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-adminprofile',
  templateUrl: './adminprofile.component.html',
  styleUrls: ['./adminprofile.component.css']
})
export class AdminprofileComponent implements OnInit {
  user: any;
  imageUrl: string | null = null;
  formData: FormData = new FormData();
  updatedName = '';
  updatedEmail = '';
  selectedFile: File | null = null;

  // Add new variables for password change
  currentPassword = '';
  newPassword = '';
  confirmNewPassword = '';

  constructor(private auth: AuthService, private router: Router, private http: HttpClient, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.user = this.auth.getUser().admin;
    this.updatedName = this.user.name;
    this.updatedEmail = this.user.email;
    if (this.user.image && this.user.image.path) {
      this.imageUrl = `http://localhost:3000/uploads/${this.user.image.path.split('\\').pop()}`;
    }
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  updateProfile(): void {
    const formData = new FormData();
    formData.append('name', this.updatedName);
    formData.append('email', this.updatedEmail);
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.http.put<any>(`http://localhost:3000/admin/updateProfileadmin/${this.user._id}`, formData)
      .subscribe({
        next: (response) => {
          this.toastr.success('Profil mis à jour avec succès');
          localStorage.setItem('auth-user', JSON.stringify({ admin: response.admin }));
          this.user = response.admin;
          this.imageUrl = response.admin.image?.path;
        },
        error: (err) => {
          console.error('Update error:', err);
          this.toastr.error('Failed to update profile.');
        }
      });
  }

  changePassword(): void {
    if (this.newPassword !== this.confirmNewPassword) {
      this.toastr.error('New password and confirm password do not match.');
      return;
    }

    const passwordData = {
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    };

    this.http.put<any>(`http://localhost:3000/admin/changePassword/${this.user._id}`, passwordData)
      .subscribe({
        next: (response) => {
          this.toastr.success('Password changed successfully.');
          this.currentPassword = '';
          this.newPassword = '';
          this.confirmNewPassword = '';
        },
        error: (err) => {
          console.error('Password change error:', err);
          this.toastr.error('Failed to change password.');
        }
      });
  }
}
