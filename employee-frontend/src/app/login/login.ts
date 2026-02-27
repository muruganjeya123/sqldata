import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.html'
})
export class LoginComponent {

  loginData = {
    username: '',
    password: ''
  };

  login() {
    const formData = new URLSearchParams();
    formData.append('username', this.loginData.username);
    formData.append('password', this.loginData.password);

    fetch('http://localhost:8080/login', {
      method: 'POST',
      body: formData,
      credentials: 'include'
    }).then(res => {
      if (res.ok) {
        window.location.href = '/employees';
      } else {
        alert('Invalid Credentials');
      }
    });
  }
}