import { Component, OnInit } from '@angular/core';
import { EjerciciosComponent } from 'src/app/components/ejercicio/ejercicio.component';
import { AppService } from 'src/app/services/app.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  imports:[EjerciciosComponent,CommonModule]
})
export class DashboardPage implements OnInit {
  usuarioActual: any;
  ejercicios: any[] = [];  

  constructor(private appService: AppService) {}

  ngOnInit() {
    this.usuarioActual = this.appService.getUsuarioActual();  
    this.ejercicios = this.appService.getEjercicios();  
  }


  actualizarEjercicios(ejercicio: any) {
    this.ejercicios.push(ejercicio);  
    this.appService.guardarEjercicio(ejercicio);
  }
}
