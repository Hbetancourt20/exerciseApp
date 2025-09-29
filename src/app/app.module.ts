import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';  // Importar AppComponent
import { AppRoutingModule } from './app-routing.module';  // Importar las rutas

@NgModule({
  declarations: [
    AppComponent,  // Asegúrate de que AppComponent esté declarado aquí
  ],
  imports: [
    BrowserModule,
    AppRoutingModule  // Asegúrate de que AppRoutingModule esté importado
  ],
  providers: [],
  bootstrap: [AppComponent]  // Arrancar la aplicación con AppComponent
})
export class AppModule { }
