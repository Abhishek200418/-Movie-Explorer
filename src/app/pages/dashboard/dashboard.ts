import { Component, OnInit } from '@angular/core';
import { Movie } from '../../models/movie';
import { Movieservice } from '../../services/movieservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule,CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  Movielist:Movie[]=[]
  filteredMovies: Movie[] = []
  search:string="";
  
  constructor(private service:Movieservice){}
  ngOnInit(): void {
   this.getMoiveDetails();
  }
  getMoiveDetails(){
    this.service.getAllMoives().subscribe((data)=>{
      this.Movielist=data;
    })
  }
  serachMovies(){
    this.filteredMovies=this.Movielist.filter(mov=>
      mov.genre.toLowerCase().includes(this.search.toLowerCase())||
       mov.description.toLowerCase().includes(this.search.toLowerCase())||
        mov.title.toLowerCase().includes(this.search.toLowerCase())||
         mov.rating.toString().includes(this.search)

    )
  }
  


}
