import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app.config';

export interface CafeItem {
  id: number;
  name: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  constructor(private http: HttpClient) {}

  searchMenu(query: string): Observable<CafeItem[]> {
    const params = new HttpParams().set('q', query || '');
    return this.http.get<CafeItem[]>(`${APP_CONFIG.NGROK_URL}/menu`, { params });
  }
}
