import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Formation } from 'src/app/models/Formation';
import { AuthService } from 'src/app/services/auth.service';
import { FormationService } from 'src/app/services/formation.service';
import { Comment } from 'src/app/models/Comment';

@Component({
  selector: 'app-formationdetails',
  templateUrl: './formationdetails.component.html',
  styleUrls: ['./formationdetails.component.css']
})
export class FormationdetailsComponent {
  formation!: Formation;
  formationId!: string;
  apprenantId: any;
  estInscrit: boolean = false;

  comments: Comment[] = [];
  newComment: string = '';

  constructor(
    private formationservic: FormationService,
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.apprenantId = this.authService.getUser().user || '';
    this.formationId = this.route.snapshot.paramMap.get('id') || '';
    this.reloadFormation();
  }

  reloadFormation(): void {
    this.formationservic.getFormationById(this.formationId).subscribe(data => {
      this.formation = data;

      // Modifier image path
      if (this.formation.image && this.formation.image.path) {
        this.formation.image = `http://localhost:3000/uploads/${this.formation.image.path.split('\\').pop()}`;
      }

      // Calculer si l'utilisateur est déjà inscrit depuis la base
      this.estInscrit = (this.formation.apprenants || []).some(
        (id: any) => id.toString() === this.apprenantId._id
      );

      this.loadComments();
    });
  }

  inscrire(): void {
    const id = this.apprenantId._id || this.apprenantId;
    this.formationservic.inscriptionFormation(id, this.formationId).subscribe(
      () => {
        this.reloadFormation(); // Mettre à jour l'état
      },
      (err) => {
        console.error('Erreur lors de l\'inscription:', err);
      }
    );
  }

  desinscrire(): void {
    const id = this.apprenantId._id || this.apprenantId;
    this.formationservic.desinscriptionFormation(id, this.formationId).subscribe(
      () => {
        this.reloadFormation(); // Mettre à jour l'état
      },
      (err) => {
        console.error('Erreur désinscription :', err);
      }
    );
  }

  loadComments(): void {
    this.formationservic.getCommentsByFormationId(this.formationId).subscribe(
      (res) => {
        this.comments = res.comments;
      },
      (err) => {
        console.error('Erreur lors du chargement des commentaires :', err);
      }
    );
  }

  submitComment(): void {
    if (!this.newComment.trim()) return;

    const userId = this.apprenantId._id;
    this.formationservic.addComment(this.formationId, userId, this.newComment).subscribe(
      () => {
        this.newComment = '';
        this.loadComments();
      },
      (err) => {
        console.error('Erreur lors de l\'ajout du commentaire :', err);
      }
    );
  }
}
