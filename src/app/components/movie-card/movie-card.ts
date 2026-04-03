import { Component, OnInit } from '@angular/core';
import { Movieservice } from '../../services/movieservice';
import { Movie } from '../../models/movie';
import { CommonModule } from '@angular/common';
import { Favorite } from '../../models/favorite';
import { Favoriteservice } from '../../services/favoriteservice';

@Component({
  selector: 'app-movie-card',
  imports: [CommonModule],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard implements OnInit {
  constructor(private service:Movieservice,private favservice:Favoriteservice){}
  Moviescard:Movie[]=[]
  ngOnInit(): void {
   this.GetDetails();
  }
GetDetails(){
  this.service.getAllMoives().subscribe((data)=>{
    this.Moviescard=data;
  })
}
Viewdetails(id:number){
  this.service.GetMoiveById(id).subscribe((data)=>{

    const header = Object.keys(data).join(",");
    const row = Object.values(data).join(",");

    const csv = [header,row].join("\n");

    const blob = new Blob([csv],{type:"text/csv"})

    const url = window.URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = "ViewDetails.csv"
    a.click()

  })
}

addFav(mov:Movie){

  const fav: Favorite = {
    title: mov.title,
    poster: mov.poster,
    year: mov.year,
    movie: mov.id!
  }

  console.log(fav)

  this.favservice.AddFavoriate(fav).subscribe(()=>{
    console.log("added")
  })

}






}
