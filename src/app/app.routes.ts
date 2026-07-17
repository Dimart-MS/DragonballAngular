import { Routes } from '@angular/router';
import { CharacterList } from './components/character-list/character-list';
import { CharacterDetail } from './components/character-detail/character-detail';

export const routes: Routes = [
  { path: '', component: CharacterList },
  { path: 'personaje/:id', component: CharacterDetail },
  { path: '**', redirectTo: '' }, //manda a listado a rutas no validas
];
