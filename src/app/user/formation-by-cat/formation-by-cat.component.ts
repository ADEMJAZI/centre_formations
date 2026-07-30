import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { error } from 'jquery';
import { Formation } from 'src/app/models/Formation';
import { AuthService } from 'src/app/services/auth.service';
import { CategoryService } from 'src/app/services/category.service';
import { FormationService } from 'src/app/services/formation.service';

@Component({
  selector: 'app-formation-by-cat',
  templateUrl: './formation-by-cat.component.html',
  styleUrls: ['./formation-by-cat.component.css']
})
export class FormationByCatComponent {
  formations: Formation[] = [];
  id!: string;
  serchQuery: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  tags : string='';
  user : any;
  likedFormations: string[] = [];
  levels = [
    {name: 'tous le niveaux', checked: false},
    { name: 'Débutant', checked: false},
    { name: 'Intermédiaire', checked: false },
    { name: 'Confirmé', checked: false },
  ];
  constructor(
    private formationService: FormationService,
    private route: ActivatedRoute,
    private router: Router,
    private http :HttpClient,
    private authService : AuthService,
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getUser().user;
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id')!;
      this.loadFormations();
    });
  }

  loadFormations(): void {
    this.formationService.getFormationByCat(this.id).subscribe(data => {
      this.formations = Array.isArray(data) ? data : [data];
      this.formations.forEach(formation => {
        if (formation.image && formation.image.path) {
          formation.image = `http://localhost:3000/uploads/${formation.image.path.split('\\').pop()}`;
        }
      });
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

    // Niveaux sélectionnés
    const selectedlevels = this.levels
      .filter((level) => level.checked)
      .map((level) => level.name);  // Send the name of the level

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
  this.formationService.likeformation(formationId, this.user._id).subscribe({
    next: () => {
      this.likedFormations.push(formationId);
      this.updateFormationLikeCount(formationId, 1);
    },
    error: (err) => console.error(err)
  });
}

unlikeTraining(formationId: string): void {
  this.formationService. dslikeformation(formationId, this.user._id).subscribe({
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





