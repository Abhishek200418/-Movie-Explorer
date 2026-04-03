import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class Movieservice {
  private Api_url="http://localhost:8080/movies";
  constructor(private http:HttpClient){}
  getAllMoives():Observable<Movie[]>{
    return this.http.get<Movie[]>(this.Api_url);
  }
  GetMoiveById(id:number):Observable<Movie>{
    return this.http.get<Movie>(`${this.Api_url}/${id}`)
  }
  
  
  
}
