import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Composant racine : une page vide qui accueillera la carte et les sections. */
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
