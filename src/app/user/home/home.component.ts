import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Formation } from 'src/app/models/Formation';
import { AuthService } from 'src/app/services/auth.service';
import { FormationService } from 'src/app/services/formation.service';
declare var $: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
formations: Formation[] = [];
  constructor(private router:Router, private auth:AuthService , private formationserv:FormationService ){}


  ngOnInit(): void {
    this.getFormation();
    $('.owl-carousel').owlCarousel({
      loop: true,
      margin: 10,
      nav: true,
      items: 1,
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: true
    });
  }



    getFormation(): void {
    this.formationserv.getallformation().subscribe({
      next: (data) => {
        this.formations = data;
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
}
