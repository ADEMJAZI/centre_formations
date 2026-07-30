import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Apprenant } from 'src/app/models/Apprenant';
import { Payement } from 'src/app/models/Payement';
import { ApprenantService } from 'src/app/services/apprenant.service';
import { PayementService } from 'src/app/services/payement.service';

@Component({
  selector: 'app-appenant',
  templateUrl: './appenant.component.html',
  styleUrls: ['./appenant.component.css']
})
export class AppenantComponent {
  apprenants: Apprenant[] = [];
  payements: Payement[] = [];

  constructor(
    private appserve: ApprenantService,
    private toster: ToastrService,
    private payementser: PayementService
  ) {}

  ngOnInit(): void {
    this.getAllApprenant();

  }

  getAllApprenant(): void {
    this.appserve.getApprenants().subscribe({
      next: response => {
        console.log("Processed Data:", response);

        if (response && response.apprenants && Array.isArray(response.apprenants)) {
          this.apprenants = response.apprenants;
          //this.mergeFormateursWithPayements();
        } else {
          console.error("Unexpected API response format");
          this.toster.error("Format de réponse invalide", "Erreur");
          this.apprenants = [];
        }
      },
      error: error => {
        console.error("Error fetching apprenants:", error);
        this.toster.error("Une erreur s'est produite lors du chargement des données", "Erreur");
      }
    });
  }



 /* mergeFormateursWithPayements(): void {
    this.apprenants.forEach(apprenant => {
      //const payement = this.payements.find(p => p.apprenantId === apprenant._id);
      apprenant.status = payement ? payement.paymentStatus : 'pending';
    });
  }*/

  deleteApprenant(id: String): void {
    this.appserve.deleteApprenant(id).subscribe({
      next: (response) => {
        console.log("Processed Data:", response);
        if (response && response.message === 'apprenant deleted successfully') {
          this.toster.success("Apprenant supprimé avec succès", "Succès");
          this.getAllApprenant(); // Refresh the list
        } else {
          console.error("Unexpected API response format", response);
          this.toster.error("Format de réponse invalide", "Erreur");
        }
      },
      error: (error) => {
        console.error("Error deleting apprenant:", error);
        if (error.status === 404) {
          this.toster.error("Apprenant non trouvé.", "Erreur");
        } else if (error.status === 500) {
          this.toster.error("Erreur serveur lors de la suppression.", "Erreur");
        } else {
          this.toster.error("Une erreur inconnue s'est produite.", "Erreur");
        }
      }
    });
  }
}
