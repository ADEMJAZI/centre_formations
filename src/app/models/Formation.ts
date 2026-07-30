import { Category } from "./Category";
import { Comment } from "./Comment";
import { Formateur } from "./Formateur";
import { SessionFormation } from "./SessionFormation";



export class Formation {
  _id!:string;
  name!:String;
  description!:String;
  image!:any;
  prix!:number;
  category!: Category;
  formateur!: Formateur;
  apprenants?: string[];
  likesCount!: number;
  level!:String;
  comments!: Comment;

}
