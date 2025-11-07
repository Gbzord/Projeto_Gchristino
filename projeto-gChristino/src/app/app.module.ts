// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

// Importação dos componentes standalone
import { HomeGChristinoComponent } from './home-gchristino/home-gchristino.component';
import { LoginGChristinoComponent } from './login-gchristino/login-gchristino.component';
import { PrincipalGChristinoComponent } from './principal-gchristino/principal-gchristino.component';

@NgModule({
  declarations: [
    AppComponent // ✅ Somente componentes NÃO-standalone aqui
  ],
  imports: [
    BrowserModule,
    HomeGChristinoComponent,
    LoginGChristinoComponent,
    PrincipalGChristinoComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }