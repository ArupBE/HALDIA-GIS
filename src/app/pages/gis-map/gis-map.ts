import { AfterViewInit, Component, inject } from '@angular/core';

import * as L from 'leaflet';
import 'leaflet-draw';

import proj4 from 'proj4';

import { GisService } from '../../services/gis';
import { Plot } from '../../models/plot.model';

@Component({
  selector: 'app-gis-map',
  imports: [],
  templateUrl: './gis-map.html',
  styleUrl: './gis-map.scss',
})

export class GisMap implements AfterViewInit {
  private gisService = inject(GisService);

  private map!: L.Map;

  utm45n = '+proj=utm +zone=45 +datum=WGS84 +units=m +no_defs';

  ngAfterViewInit(): void {
    this.initializeMap();

    this.loadPlots();
  }

  initializeMap(): void {
    this.map = L.map('map').setView([22.0336, 88.0933], 15);

    // Google Satellite
    const googleSat = L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
      attribution: '© Google',
      maxZoom: 20,
    }).addTo(this.map);

    // OSM
    const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    });

    // Layer Control
    L.control
      .layers({
        'Google Satellite': googleSat,
        OSM: osm,
      })
      .addTo(this.map);

    // Bounds
    const haldiaBounds = L.latLngBounds([21.98, 88.05], [22.07, 88.13]);

    this.map.setMaxBounds(haldiaBounds);

    this.map.fitBounds(haldiaBounds);

    this.map.setMinZoom(13);

    this.map.on('moveend', () => {
      if (!haldiaBounds.contains(this.map.getCenter())) {
        this.map.panInsideBounds(haldiaBounds, { animate: true });
      }
    });
  }

  loadPlots(): void {
    this.gisService.getPlots().subscribe({
      next: (plots: Plot[]) => {
        plots.forEach((plot) => {
          const coordsLatLng = this.utmToLatLng(plot.boundary);

          const fillColor = plot.status === 'V' ? 'green' : 'red';

          L.polygon(coordsLatLng as any, {
            color: 'black',
            weight: 1,
            fillColor: fillColor,
            fillOpacity: 0.6,
          }).addTo(this.map).bindTooltip(`
            <b>Plot:</b> ${plot.plotId}<br/>
            <b>Status:</b>
            ${plot.status === 'V' ? 'Vacant' : 'Occupied'}
          `);
        });
      },

      error: (err) => {
        console.error(err);
      },
    });
  }

  utmToLatLng(coordsUTM: number[][]): number[][] {
    return coordsUTM.map((pt) => {
      const ll = proj4(this.utm45n, 'WGS84', pt);

      return [ll[1], ll[0]];
    });
  }
}
