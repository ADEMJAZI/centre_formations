import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import axios from 'axios';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-loginuser',
  templateUrl: './loginuser.component.html',
  styleUrls: ['./loginuser.component.css']
})
export class LoginuserComponent {
    loginform!: FormGroup;
    islogged = false;
  constructor(
        private authserv: AuthService,
        private router: Router,
        private fb: FormBuilder,
        private toastr: ToastrService
  ) {
    this.loginform = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }
  onSubmit(): void {
    this.authserv.login(this.loginform.value.email, this.loginform.value.password).subscribe(res => {
      if (res) {
        this.islogged = true;
        localStorage.setItem('token-user', JSON.stringify(res.token));
        localStorage.setItem('auth-user', JSON.stringify(res));
        localStorage.setItem('islogged', JSON.stringify( this.islogged));


        if (res.user.role === 'apprenant') {
          axios.get(`http://localhost:3000/apprenant/getbyId/${res.user._id}`).then((response) => {
            this.router.navigate(['/profil']);
          }).catch((error) => {
            console.error(error);
          });

        } else if (res.user.role === 'formateur') {
          axios.get(`http://localhost:3000/formateur/getbyId/${res.user._id}`).then((response) => {
            this.router.navigate(['/profil_formateur']);
          }).catch((error) => {
            console.error(error);
          });

        } else {
          this.router.navigate(['/loginuser']);
        }
      }
    });
  }
}


