import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Favorite } from '../models/favorite';

@Injectable({
  providedIn: 'root',
})
export class Favoriteservice {
  private Api_url="http://localhost:8080/favorite";
  constructor(private http:HttpClient){}
  getAllFavoriate():Observable<Favorite[]>{
    return this.http.get<Favorite[]>(this.Api_url);
  }
  AddFavoriate(fav:Favorite):Observable<Favorite>{
    return this.http.post<Favorite>(this.Api_url,fav);
  }
  DeleteFavoriate(id:number):Observable<void>{
    return this.http.delete<void>(`${this.Api_url}/${id}`)
  }
  GetFavoriate(id:number):Observable<Favorite>{
    return this.http.get<Favorite>(`${this.Api_url}/${id}`)
  }
 
}
