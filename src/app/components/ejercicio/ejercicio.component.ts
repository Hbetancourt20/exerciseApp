import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppService } from 'src/app/services/app.service';

@Component({
  selector: 'app-ejercicios',
  templateUrl: './ejercicio.component.html',
  styleUrls: ['./ejercicio.component.scss'],
  imports: [FormsModule]
})
export class EjerciciosComponent {
  tipoEjercicio: string = '';
  duracion: number = 0;
  comentarios: string = '';

  @Output() ejercicioGuardado = new EventEmitter<any>();  

  constructor(private appService: AppService) {}

 
  guardarEjercicio() {
    if (this.tipoEjercicio && this.duracion > 0) {
      const ejercicio = {
        tipoEjercicio: this.tipoEjercicio,
        duracion: this.duracion,
        comentarios: this.comentarios
      };

    
      this.ejercicioGuardado.emit(ejercicio);
      
  
      this.tipoEjercicio = '';
      this.duracion = 0;
      this.comentarios = '';
    } else {
      alert('Por favor, ingresa los datos correctamente');
    }
  }
}
