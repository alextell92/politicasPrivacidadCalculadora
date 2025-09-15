import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PoliticasprivacidadComponent } from './politicasprivacidad/politicasprivacidad.component';

const routes: Routes = [
  {path :'Home',component:HomeComponent},
  {path :'PoliticaPrivacidad',component:PoliticasprivacidadComponent},

  {path: "**", pathMatch: "full", redirectTo:"/PoliticaPrivacidad"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
