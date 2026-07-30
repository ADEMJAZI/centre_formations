import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-singupformateur',
  templateUrl: './singupformateur.component.html',
  styleUrls: ['./singupformateur.component.css']
})
export class SingupformateurComponent {
  formateurform!: FormGroup;
  selectedCV!: File | null;
  constructor(
    private authserv: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    this.formateurform = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      phone: ['', Validators.required],
      cv: [null, [Validators.required]],
    });
  }

     // Handle file selection
     onSelected(event: any): void {
      this.selectedCV = event.target.files[0];

      }
  onSubmit(): void {
    if (this.formateurform.valid) {
      const formData = new FormData();
      formData.append('firstName', this.formateurform.value.firstName);
      formData.append('lastName', this.formateurform.value.lastName);
      formData.append('phone', this.formateurform.value.phone);
      formData.append('address', this.formateurform.value.address);
      formData.append('email', this.formateurform.value.email);
      formData.append('password', this.formateurform.value.password);

      if (this.selectedCV) {
        formData.append('cv', this.selectedCV);
      }

      formData.append('experience', this.formateurform.value.experience);

      this.authserv.registerFormateur(formData).subscribe(
        (res: any) => {
          this.toastr.success('Bienvenue dans notre plateforme');
          this.router.navigate(['/loginuser']);
        },
        (err: any) => {
          this.toastr.error('Erreur de connexion');
        }
      );
    }
  }
}
