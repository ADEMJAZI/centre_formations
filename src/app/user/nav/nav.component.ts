import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Category } from 'src/app/models/Category';
import { AuthService } from 'src/app/services/auth.service';
import { CategoryService } from 'src/app/services/category.service';
import { niceNum } from 'src/assets/dash/vendor/chart.js/helpers';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent {
  //islogged: boolean = false;
  categorys: Category[] = [];
  islogged:boolean=(localStorage.getItem("islogged") ?? "false")==="true";
  user!:  any;
  userConnect!: any;
constructor(private router:Router, private auth:AuthService, private categoryservice: CategoryService ){}
  logout(): void {

    this.auth.logout();
    this.router.navigate(['/loginuser']);

    this.islogged = false;
    localStorage.setItem("islogged", JSON.stringify( this.islogged ));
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

  ngOnInit(): void {
    this.getallcategory();
    if (localStorage.getItem("auth-user")!==null){
      this.user = this.auth.getUser().user;
    } else this.user = "user";
   this.islogged= localStorage.getItem("islogged")==="true";
    /*if (localStorage.getItem('auth-user') !== null && this.user!==null) {
      this.islogged = true;
    } else {
      this.islogged = this.auth.isLoggedIn();
      console.log('islogged:', this.islogged);
    }*/

  }


}
