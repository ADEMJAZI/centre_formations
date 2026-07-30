import { Apprenant } from "./Apprenant";
import { Formation } from "./Formation";

export class Payement {
  _id!:String;
  montant!:Number;
  date!:Date;
  formation!:Formation;
  apprenant!:Apprenant;
  montant_restan!:Number;
  paymentStatus!:String;
  tranches!:[{
    montant_tranche:Number;
    date_tranche:Date;
  }]

}
