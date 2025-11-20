import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home';
import { MovieComponent } from './componentes/movie/movie';
import { ContactoComponent } from './componentes/contacto/contacto';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'pelicula', component: MovieComponent },
  { path: 'contacto', component: ContactoComponent },
];
