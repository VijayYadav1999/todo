import { Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  standalone: true,
  template: `<div class="welcome-message">Welcome inside Login Component!</div>`,
  styles: [`.welcome-message { color: #1976d2; font-weight: bold; margin-top: 1rem; }`]
})
export class WelcomeComponent {}
