import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UsuariosComponent } from 'src/app/components/usuarios/usuarios.component';
import { AppService } from 'src/app/services/app.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports:[UsuariosComponent]
})
export class RegisterPage {

  constructor(private appService: AppService, private router: Router) {}

  
  onUsuarioRegistrado(usuario: any) {
    this.appService.registrarUsuario(usuario);  
    this.router.navigate(['/login']);  
  }
}
