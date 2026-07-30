import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-forgot',
  templateUrl: './forgot.component.html',
  styleUrls: ['./forgot.component.css']
})
export class ForgotComponent {
  constructor(private authserv:AuthService , private http:HttpClient) {}
  email!:string;
  message ! :string;

  ngOnInit(){}

 // forgot.component.ts
sendResetMail() {
  const apprenantRequest = this.http.post<{ message: string }>(
    'http://localhost:3000/apprenant/forgetPassword',
    { email: this.email }
  );

  const formateurRequest = this.http.post<{ message: string }>(
    'http://localhost:3000/formateur/forgetPassword',
    { email: this.email }
  );

  forkJoin([apprenantRequest, formateurRequest]).subscribe(
    ([apprenantRes, formateurRes]) => {
      if (apprenantRes?.message) {
        this.message = apprenantRes.message;
      } else if (formateurRes?.message) {
        this.message = formateurRes.message;
      } else {
        this.message = "Reset link sent (if email exists).";
      }
    },
    (error) => {
      console.error("Error:", error);
      this.message = "Email not found in either account.";
    }
  );
}


}
