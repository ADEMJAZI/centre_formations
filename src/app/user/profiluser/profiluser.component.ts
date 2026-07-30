import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Apprenant } from 'src/app/models/Apprenant';
import { Formation } from 'src/app/models/Formation';
import { ApprenantService } from 'src/app/services/apprenant.service';
import { AuthService } from 'src/app/services/auth.service';
import { FormationService } from 'src/app/services/formation.service';

declare var $: any;

@Component({
  selector: 'app-profiluser',
  templateUrl: './profiluser.component.html',
  styleUrls: ['./profiluser.component.css']
})
export class ProfiluserComponent implements OnInit {
  user: any;
  profileForm!: FormGroup;
  apprenant!: Apprenant;
  isLoggedIn: boolean = false;
  formateurdata:any;
  userProfile: any;
   formations: Formation[] = [];
   estInscrit: boolean = false;


  constructor(
    private authes: AuthService,
    private appserv: ApprenantService,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private formationserv:FormationService,
  ) {}

  ngOnInit(): void {

    this.initForm();
    this.user = this.authes.getUser().user;
    this.getformationbyapprenantId( this.user._id);
    this.formateurdata=this.user
    console.log(this.formateurdata)
  }

  initForm() {
    this.profileForm = this.fb.group({
      firstName: [this.user ? this.user.firstName : '', Validators.required],
      lastName: [this.user ? this.user.lastName : '', Validators.required],
      address: [this.user ? this.user.address : '', Validators.required],
      email: [this.user ? this.user.email : '', [Validators.required, Validators.email]],
      phone: [this.user ? this.user.phone : '', [Validators.required, Validators.pattern('^[0-9]+$')]]
    });
  }




  updateApprenant() {
   /* if (this.profileForm.invalid) {
      this.toastr.warning('Veuillez remplir tous les champs correctement');
      return;
    }*/


      window.localStorage.getItem('auth-user');
      this.appserv.updateApp(this.user._id, this.formateurdata).subscribe({
        next: (response) => {
          window.localStorage.setItem('auth-user', JSON.stringify({user: response}));
          console.log('Profil mis à jour avec succès', response);
          this.toastr.success('Profil mis à jour avec succès');
          $('#updateProfileModal').modal('hide');
          window.location.reload();
        },
        error: (error) => {
          console.error(error);
          this.toastr.error('Erreur lors de la mise à jour du profil');
        }
      });

  }
  getformationbyapprenantId(apprenantId: String): void {
    this.appserv.getformationsByApprenantId(apprenantId).subscribe({
      next: (data) => {
        this.formations = data;
        console.log(this.formations);
        this.formations.forEach((formation) => {
          if (formation.image && formation.image.path) {
            formation.image = `http://localhost:3000/uploads/${formation.image.path.split('\\').pop()}`;
          }
        });
      },
      error: (error) => {
        console.log('Error fetching formations:', error);
      }
    });
  }

}
