import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { HomeGChristinoComponent } from './home-g-christino/home-g-christino.component';
import { LoginGChristinoComponent } from './login-g-christino/login-g-christino.component';


const routes: Routes = [
  { path: '', component: LoginGChristinoComponent },
  { path: 'home', component: HomeGChristinoComponent  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
