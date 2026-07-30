import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { count } from 'rxjs';
import { Category } from 'src/app/models/Category';
import { Formation } from 'src/app/models/Formation';
import { AuthService } from 'src/app/services/auth.service';
import { CategoryService } from 'src/app/services/category.service';
import { FormationService } from 'src/app/services/formation.service';

@Component({
  selector: 'app-cours',
  templateUrl: './cours.component.html',
  styleUrls: ['./cours.component.css']
})
export class CoursComponent {
  serchQuery: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  tags : string='';
  user : any;
  likedFormations: string[] = [];
  categorys: Category[] = [];
  formations: Formation[] = [];
  levels = [
    {name: 'tous le niveaux', checked: false},
    { name: 'Débutant', checked: false},
    { name: 'Intermédiaire', checked: false},
    { name: 'Confirmé', checked: false },
  ];
  constructor( private authService: AuthService, private formationserv: FormationService , private http : HttpClient ,
    private categoryservice : CategoryService
  ){}
  ngOnInit(): void {
    this.user = this.authService.getUser().user;

    this.getFormation();
    this.getAllCategories();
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
  // Get all categories
  getAllCategories(): void {
    this.categoryservice.getCategory().subscribe({
      next: (data) => {
        this.categorys = data.map((cat) => ({
          ...cat,
          checked: false
        }));
        console.log(this.categorys);
      },
      error: (error) => {
        console.log('Error fetching categories:', error);
      }
    });
  }

// Filter formations based on search query
filterFormations(): void {
  const params: any = {};

  // Recherche textuelle
  if (this.serchQuery) {
    params.query = this.serchQuery;
  }

  // Prix min et max
  if (this.minPrice != null) {
    params.minPrice = this.minPrice;
  }

  if (this.maxPrice != null) {
    params.maxPrice = this.maxPrice;
  }

  // Tags séparés par des virgules
  if (this.tags && typeof this.tags === 'string') {
    params.tags = this.tags.split(',').map((tag: string) => tag.trim());
  }

  // Catégories sélectionnées
  const selectedCategories = this.categorys
    .filter((category) => category.checked)
    .map((category) => category._id);

  if (selectedCategories.length > 0) {
    params.categories = selectedCategories;
  }

  // Niveaux sélectionnés
  const selectedlevels = this.levels
    .filter((level) => level.checked)
    .map((level) => level.name);

  if (selectedlevels.length > 0) {
    params.levels = selectedlevels;
  }

  // Appel HTTP
  this.http.get<any[]>('http://localhost:3000/formation/searchTraining', { params })
    .subscribe(
      (resultat) => {
        this.formations = resultat.map((formation: any) => {
          if (formation.image?.path) {
            const imageName = formation.image.path.split('\\').pop();
            formation.image = `http://localhost:3000/uploads/${imageName}`;
          } else {
            formation.image = 'assets/default-image.jpg';
          }
          return formation;
        });
      },
      (err) => {
        console.error('Erreur lors de la récupération des formations:', err);
      }
    );
}


//Review formation
likeTraining(formationId: string): void {
  this.formationserv.likeformation(formationId, this.user._id).subscribe({
    next: () => {
      this.likedFormations.push(formationId);
      this.updateFormationLikeCount(formationId, 1);
    },
    error: (err) => console.error(err)
  });
}

unlikeTraining(formationId: string): void {
  this.formationserv. dslikeformation(formationId, this.user._id).subscribe({
    next: () => {
      this.likedFormations = this.likedFormations.filter(id => id !== formationId);
      this.updateFormationLikeCount(formationId, -1);
    },
    error: (err) => console.error(err)
  });
}

isLiked(formationId: string): boolean {
  return this.likedFormations.includes(formationId);
}

toggleLike(formationId: string): void {
  if (this.isLiked(formationId)) {
    this.unlikeTraining(formationId);
  } else {
    this.likeTraining(formationId);
  }
}



private updateFormationLikeCount(formationId: String, increment: number): void {
  this.formations = this.formations.map(formation => {
    if (formation._id === formationId) {
      return {
        ...formation,
        likesCount: (formation.likesCount || 0) + increment
      };
    }
    return formation;
  });
}
}
