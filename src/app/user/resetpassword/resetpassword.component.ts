import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-resetpassword',
  templateUrl: './resetpassword.component.html',
  styleUrls: ['./resetpassword.component.css']
})
export class ResetpasswordComponent implements OnInit {
  token: string | null = null;
  actorType: string | null = null;
  newpassword = '';
  confirmPassword = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
  ) {}

  ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.token = params.get('token');
  });

  this.route.queryParamMap.subscribe(queryParams => {
    this.actorType = queryParams.get('type');
  });

  console.log("Token:", this.token);
  console.log("Actor Type:", this.actorType);
  }

  resetPassword() {
    if (this.newpassword !== this.confirmPassword) {
      console.log("Passwords do not match");
      return;
    }

    if (!this.token || !this.actorType) {
      console.log("Token or actor type is missing!");
      return;
    }

    if (this.actorType === 'formateur') {
      this.auth.resetPasswordformateur(this.token, this.newpassword).subscribe(
        (response: any) => {
          console.log(response.message);
          this.router.navigate(['/loginuser']);
        },
        (error) => {
          console.error("Error:", error);
        }
      );
    } else if (this.actorType === 'apprenant') {
      this.auth.resetPassword(this.token, this.newpassword).subscribe(
        (response: any) => {
          console.log(response.message);
          this.router.navigate(['/loginuser']);
        },
        (error) => {
          console.error("Error:", error);
        }
      );
    } else {
      console.log("Unknown user type");
    }
  }
}
