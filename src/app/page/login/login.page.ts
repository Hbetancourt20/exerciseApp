import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/services/app.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports:[FormsModule]
})
export class LoginPage {
  correo: string = '';
  password: string = '';

  constructor(private appService: AppService, private router: Router) {}

  onLogin() {
    const usuarioValido = this.appService.validarUsuario(this.correo, this.password);
    
    if (usuarioValido) {
      this.router.navigate(['/dashboard']); 
    } else {
      alert('Usuario o contraseña incorrectos');
    }
  }
}
