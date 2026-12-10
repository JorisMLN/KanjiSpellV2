import { Routes } from '@angular/router';
import { ReadingPage } from './views/reading/reading-page';

// Provisoire : la lecture occupe la route par défaut jusqu'à la carte de la
// phase 3.
export const routes: Routes = [{ path: '', component: ReadingPage }];
