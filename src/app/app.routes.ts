import { Routes } from '@angular/router';
import { SailorList } from './components/sailor-list/sailor-list';

export const routes: Routes = [
  { path: 'app-sailor-list', component: SailorList },
  { path: '', redirectTo: '/app-sailor-list', pathMatch: 'full' }, // Ruta por defecto
  { path: '**', component: SailorList }, // Ruta comodín para errores
];
