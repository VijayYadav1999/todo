import { Routes } from '@angular/router';
import { Login } from '../login/login/login';
import { AboutComponent } from './about';

export const routes: Routes = [
	{ path: '', component: Login },
	{ path: 'about', component: AboutComponent },
];
