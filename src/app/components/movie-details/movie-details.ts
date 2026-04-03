import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { Movieservice } from '../../services/movieservice';

@Component({
  selector: 'app-movie-details',
  imports: [CommonModule],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails implements OnInit{
  constructor(private movieservice:Movieservice){}
  Moviedetails:Movie[]=[]
  ngOnInit(): void {
   this.getDetails()
  }
  getDetails(){
    this.movieservice.getAllMoives().subscribe((data)=>{
      this.Moviedetails=data;
    })
  }

}
