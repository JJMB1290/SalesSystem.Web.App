import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '../models/store';
import { HttpClient } from '@angular/common/http';
import { environment } from '../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private url = `${environment.apiUrl}api/stores`;

  constructor(private http: HttpClient) {}

  getAllStores(): Observable<Store[]> {
    return this.http.get<Store[]>(`${this.url}/getAll`);
  }

  getStore(id: number): Observable<Store> {
    return this.http.get<Store>(`${this.url}/getById/${id}`);
  }

  createStore(store: Store): Observable<Store> {
    return this.http.post<Store>(`${this.url}/create`, store);
  }

  updateStore(id: number, store: Store): Observable<void> {
    return this.http.put<void>(`${this.url}/update/${id}`, store);
  }

  deleteStore(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/delete/${id}`);
  }
  
}
