import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Plot } from '../models/plot.model';

@Injectable({
  providedIn: 'root'
})
export class GisService {

  private http = inject(HttpClient);

  private apiUrl =
    'http://192.168.0.70:8080/HdcGisPlot/api';

  getPlots(): Observable<Plot[]> {

    return this.http.get<Plot[]>(
      `${this.apiUrl}/plots`
    );
  }
}