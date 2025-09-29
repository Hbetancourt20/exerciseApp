import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppService {
  usuarios: any[] = [];  
  ejercicios: any[] = [];  
  usuarioActual: any = null; 

  constructor() {}

  
  registrarUsuario(usuario: any) {
    this.usuarios.push(usuario);
  }


  validarUsuario(correo: string, password: string) {
    this.usuarioActual = this.usuarios.find(user => user.correo === correo && user.password === password);
    return this.usuarioActual;  
  }


  getUsuarioActual() {
    return this.usuarioActual;
  }


  guardarEjercicio(ejercicio: any) {
    this.ejercicios.push(ejercicio);
  }

  
  getEjercicios() {
    return this.ejercicios.filter(ejercicio => ejercicio.usuario === this.usuarioActual?.nombre);
  }
}
