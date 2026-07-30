import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriesComponent } from './Admin/categories/categories/categories.component';
import { DashboardComponent } from './Admin/dashboard/dashboard/dashboard.component';
import { AppenantComponent } from './Admin/Appenant/appenant/appenant.component';
import { LoginComponent } from './Admin/login/login.component';
import { FormationComponent } from './Admin/formation/formation.component';
import { adminguardGuard } from './services/adminguard.guard';
import { FormateurComponent } from './Admin/formateur/formateur.component';
import { HomeComponent } from './user/home/home.component';
import { LoginuserComponent } from './user/auth/loginuser/loginuser.component';
import { RegisterComponent } from './user/auth/register/register.component';
import { SingupformateurComponent } from './user/auth/singupformateur/singupformateur.component';
import { userguardGuard } from './services/userguard.guard';
import { ProfiluserComponent } from './user/profiluser/profiluser.component';
import { ForgotComponent } from './user/forgot/forgot.component';
import { CoursComponent } from './user/cours/cours.component';
import { FormationdetailsComponent } from './user/formationdetails/formationdetails.component';
import { FormationByCatComponent } from './user/formation-by-cat/formation-by-cat.component';
import { ResetpasswordComponent } from './user/resetpassword/resetpassword.component';
import { SessionComponent } from './Admin/session/session.component';
import { AdminprofileComponent } from './Admin/adminprofile/adminprofile.component';
import { PayementuserComponent } from './Admin/payementuser/payementuser.component';
import { AboutComponent } from './user/about/about.component';
import { ProfilFormateurComponent } from './user/profil-formateur/profil-formateur.component';
import { formateurguardGuard } from './services/formateurguard.guard';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {path:'category',component:CategoriesComponent},
  {path:'dash',component:DashboardComponent, canActivate:[adminguardGuard]},
  {path:'appenant',component:AppenantComponent},
  {path:'alogin',component:LoginComponent},
  {path:'formation',component:FormationComponent},
  {path:'formateur',component:FormateurComponent},
  {path:'home',component:HomeComponent},
  {path:'loginuser',component:LoginuserComponent},
  {path:'singup',component:RegisterComponent},
  {path:'singupformateur',component:SingupformateurComponent},
  {path:'profil',component:ProfiluserComponent, canActivate:[userguardGuard]},
  {path:'forget',component:ForgotComponent},
  {path:'cours',component:CoursComponent},
  {path:'details/:id',component:FormationdetailsComponent},
  {path : 'formCat/:id',component:FormationByCatComponent},
  {path: 'reset-password/:token',component:ResetpasswordComponent},
  {path:'session',component:SessionComponent},
  {path:'adminprofile',component:AdminprofileComponent},
  {path:'payementuser/:id',component:PayementuserComponent},
  {path:'about',component:AboutComponent},
  { path:'profil_formateur',component:ProfilFormateurComponent, canActivate:[formateurguardGuard] }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
