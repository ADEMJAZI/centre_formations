import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Admin } from 'src/app/models/Admin';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  form: any ={
    email: null,
    password: null
  }

  constructor(private authservis: AuthService, private router: Router) { }

  ngOnInit(): void {}

  login(): void {
    this.authservis.loginAdmin(this.form.email, this.form.password).subscribe({
      next: data => {
        if(data) {
          this.authservis.saveUser(data);
        console.log(data);
        this.router.navigate(['/dash']);
        } else {
          this.router.navigate(['/login']);
        }
      },
      error: error => {
        console.log(error);
      }
    });
  }
}
