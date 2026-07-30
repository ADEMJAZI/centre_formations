import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Formation } from 'src/app/models/Formation';
import { FormationService } from 'src/app/services/formation.service';
import { PayementService } from 'src/app/services/payement.service';

@Component({
  selector: 'app-payementuser',
  templateUrl: './payementuser.component.html',
  styleUrls: ['./payementuser.component.css']
})
export class PayementuserComponent implements OnInit {
  payements: any[] = [];
  nombreApprenants: number = 0;
  apprenantId: string = '';
  trancheMontant: number = 0;
  selectedFormationId: string = '';
  selectedFormation: any = null;
  formations: Formation[] = [];
  showPaymentForm: boolean = false;
  paymentData= { montant_tranche: 0}

  constructor(
    private payser: PayementService,
    private route: ActivatedRoute,
    private formationserv: FormationService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.apprenantId = params.get('id')!;
      this.getPaymentForApprenant(this.apprenantId);
    });
  }

  togglePaymentForm(): void {
    this.showPaymentForm = !this.showPaymentForm;
    if (!this.paymentData) {
      this.paymentData = { montant_tranche: 0 };
    }
  }

  cancelForm(id: string): void {
    this.showPaymentForm = false;
    this.paymentData = { montant_tranche: 0 };
  }

  getFormation(): void {
    this.formationserv.getallformation().subscribe({
      next: (data) => {
        this.formations = data;
        console.log(this.formations);
      },
      error: (error) => {
        console.log('Error fetching formations:', error);
      }
    });
  }

  addPayment(apprenantId: string, formationId: string, tranches: any): void {
     tranches = {
      montant_tranche: this.paymentData.montant_tranche
    };

    this.payser.creetpayementByParams(apprenantId, formationId, tranches).subscribe({
      next: (data) => {
        this.payements = data;
        window.location.reload();
        console.log('Paiement ajouté avec succès', this.payements);
       // this.cancelForm(id); // Reset form après ajout
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout du paiement:', error);
      }
    });
  }

  get filteredPayements(): any[] {
    if (!this.selectedFormationId) return this.payements;
    return this.payements.filter(p => p.formationId._id === this.selectedFormationId);
  }

  selectFormation(pay: any): void {
    this.selectedFormation = pay;
  }

  getTotalTranche(tranches: any[]): number {
    if (!tranches || !Array.isArray(tranches)) return 0;
    return tranches.reduce((acc, t) => acc + (t.montant_tranche || 0), 0);
  }

  getPaymentForApprenant(apprenantId: string) {
    this.payser.getPayementByapprenantId(apprenantId).subscribe({
      next: (data) => {
        this.payements = data;

        this.payements.forEach((payement) => {
          console.log("fr",payement.formation._id)
          this.nombreApprenants = payement.formation.apprenants.length;
        });
        console.log('Paiements récupérés:', this.payements);
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des paiements:', error);
      }
    });
  }
}
