import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `<div class="about">This is the About page component rendered via router!</div>`,
  styles: [`.about { color: #388e3c; font-size: 1.2rem; margin: 2rem; }`]
})
export class AboutComponent {}
