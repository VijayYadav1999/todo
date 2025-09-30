import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { WelcomeComponent } from './welcome';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf, WelcomeComponent],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  @Output() loginSuccess = new EventEmitter<void>();
  username = '';
  password = '';
  error = '';

  login() {
    if (this.username === 'admin' && this.password === 'admin') {
      this.error = '';
      this.loginSuccess.emit();
    } else {
      this.error = 'Invalid username or password';
    }
  }
}
