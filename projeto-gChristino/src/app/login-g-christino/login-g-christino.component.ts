import { Component } from '@angular/core';

@Component({
  selector: 'app-login-g-christino',
  standalone: true,
  templateUrl: './login-g-christino.component.html'
})
export class LoginGChristinoComponent {
  email = '';
  senha = '';

  login() {
    if (this.email === 'teste.com.br' && this.senha === 'teste') {
      alert('Login bem-sucedido!');
    } else {
      alert('Credenciais inválidas');
    }
  }
}
