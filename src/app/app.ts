import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { Login } from '../login/login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo');
  isLoggedIn = false;

  handleLoginSuccess() {
    this.isLoggedIn = true;
  }
}
