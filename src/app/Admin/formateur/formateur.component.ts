import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Formateur } from 'src/app/models/Formateur';
import { Formation } from 'src/app/models/Formation';
import { FormateurService } from 'src/app/services/formateur.service';
import { FormationService } from 'src/app/services/formation.service';

@Component({
  selector: 'app-formateur',
  templateUrl: './formateur.component.html',
  styleUrls: ['./formateur.component.css']
})
export class FormateurComponent implements OnInit {
  formateurs: Formateur[] = [];
  formations: Formation[] = [];
  slectedFormateurId!:String;

  constructor(
    private formateurservic: FormateurService,
    private formationservic: FormationService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.getFormateurs();
    //this.getFormation();
  }

  getFormateurs() {
    this.formateurservic.getFormateur().subscribe(
      (data) => {
        this.formateurs = data;
        console.log(this.formateurs);
      },
      (error) => {
        this.toastr.error('Failed to load formateurs', 'Error');
        console.log(error);
      }
    );
  }



  openModal(formateurId: String) {
    this.slectedFormateurId = formateurId;
    console.log(this.slectedFormateurId)
    this.formationservic.getallformation().subscribe({
      next: (data) => {
        this.formations = data;
        console.log(this.formations);
      },
      error: (error) => {
        this.toastr.error('Failed to load formations', 'Error');
        console.log('Error fetching formations:', error);
      }
    });
  }

  affecterFormation(formationId:String) {
    if(formationId){
      const formateurId=this.slectedFormateurId;
      this.formateurservic.affect(formateurId,formationId).subscribe(
        () => {
          this.toastr.success('success', 'affectee...');
        },
        error =>  this.toastr.error('Failed to affect', 'Error')
      );
    } else {
      this.toastr.error('error', 'Error')
    }
  }

  downloadCv(formateurId: String) {
    this.formateurservic.downlaodcv(formateurId).subscribe(
      (response) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cv.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      (error) => {
        this.toastr.error('Failed to download CV', 'Error');
        console.log(error);
      }
    );
  }
  activerFormateur(formateurId: String) {
    this.formateurservic.activationFormateur(formateurId).subscribe(
      () => {
        this.toastr.success('success', 'activated');
        this.getFormateurs();
      },
      (error) => {
        this.toastr.error('Failed to activate formateur', 'Error');
        console.log(error);
      }
    );
  }
}
