import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  appranentform!: FormGroup;

  constructor(
    private authserv: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    this.appranentform = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      address: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.appranentform.valid) {
      const { firstName, lastName, phone, address, email, password } = this.appranentform.value;
      this.authserv.register(firstName, lastName, phone, address, email, password).subscribe(
        response => {
          this.toastr.success('Registration successful!');
          this.router.navigate(['/login']);
        },
        error => {
          this.toastr.error('Registration failed. Please try again.');
        }
      );
    }
  }
}
