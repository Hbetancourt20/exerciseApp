import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss'],
  imports:[FormsModule]
})
export class UsuariosComponent {
  @Output() usuarioRegistrado = new EventEmitter<object>();  
  nombre: string = '';
  correo: string = '';
  password: string = '';

  constructor() {}

  
  onRegister() {
    if (this.nombre && this.correo && this.password) {
      const nuevoUsuario = { nombre: this.nombre, correo: this.correo, password: this.password };
      this.usuarioRegistrado.emit(nuevoUsuario);  
    } else {
      alert('Por favor, completa todos los campos');
    }
  }
}
