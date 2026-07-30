import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './Admin/dashboard/dashboard/dashboard.component';
import { SidebarComponent } from './Admin/sidebar/sidebar/sidebar.component';
import { CategoriesComponent } from './Admin/categories/categories/categories.component';
import { AppenantComponent } from './Admin/Appenant/appenant/appenant.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { LoginComponent } from './Admin/login/login.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormationComponent } from './Admin/formation/formation.component';
import { FormateurComponent } from './Admin/formateur/formateur.component';
import { HomeComponent } from './user/home/home.component';
import { LoginuserComponent } from './user/auth/loginuser/loginuser.component';
import { RegisterComponent } from './user/auth/register/register.component';
import { NavComponent } from './user/nav/nav.component';
import { SingupformateurComponent } from './user/auth/singupformateur/singupformateur.component';
import { ProfiluserComponent } from './user/profiluser/profiluser.component';
import { ForgotComponent } from './user/forgot/forgot.component';
import { CoursComponent } from './user/cours/cours.component';
import { FormationdetailsComponent } from './user/formationdetails/formationdetails.component';
import { FooterComponent } from './user/footer/footer.component';
import { FormationByCatComponent } from './user/formation-by-cat/formation-by-cat.component';
import { ResetpasswordComponent } from './user/resetpassword/resetpassword.component';
import { SessionComponent } from './Admin/session/session.component';
import { AdminprofileComponent } from './Admin/adminprofile/adminprofile.component';
import { PayementuserComponent } from './Admin/payementuser/payementuser.component';
import { CategorycoursComponent } from './user/categorycours/categorycours.component';
import { AskedComponent } from './user/asked/asked.component';
import { InstructorsComponent } from './user/instructors/instructors.component';
import { AboutComponent } from './user/about/about.component';
import { ProfilFormateurComponent } from './user/profil-formateur/profil-formateur.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { ChatComponent } from './user/chat/chat.component';
const config: SocketIoConfig = {
  url: 'http://localhost:3000',
  options: {}
};
@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SidebarComponent,
    CategoriesComponent,
    AppenantComponent,
    LoginComponent,
    FormationComponent,
    FormateurComponent,
    HomeComponent,
    LoginuserComponent,
    RegisterComponent,
    NavComponent,
    SingupformateurComponent,
    ProfiluserComponent,
    ForgotComponent,
    CoursComponent,
    FormationdetailsComponent,
    FooterComponent,
    FormationByCatComponent,
    ResetpasswordComponent,
    SessionComponent,
    AdminprofileComponent,
    PayementuserComponent,
    CategorycoursComponent,
    AskedComponent,
    InstructorsComponent,
    AboutComponent,
    ProfilFormateurComponent,
    ChatComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),
    SocketIoModule.forRoot(config),
    BrowserAnimationsModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
