import { Component } from '@angular/core';
import { GisMap } from './pages/gis-map/gis-map';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GisMap],
  template: `<app-gis-map />`
})
export class App {}