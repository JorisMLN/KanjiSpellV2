import { Component } from '@angular/core';
import { JapanMap } from '../map/japan-map';

/**
 * L'écran voilé : tout le Japon sous un voile flou et nacré, et au centre un
 * bloc vertical qui porte le contenu projeté. Partagé par la connexion et
 * l'inscription. Specs : `connexion`, `inscription`.
 */
@Component({
  selector: 'app-veiled-screen',
  imports: [JapanMap],
  templateUrl: './veiled-screen.html',
  styleUrl: './veiled-screen.scss',
})
export class VeiledScreen {}
