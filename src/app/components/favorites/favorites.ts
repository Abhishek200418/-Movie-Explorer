import { Component, OnInit } from '@angular/core';
import { Favorite } from '../../models/favorite';
import { Favoriteservice } from '../../services/favoriteservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favorites',
  imports: [CommonModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites implements OnInit {
  constructor(private service:Favoriteservice){}
  ngOnInit(): void {
    this.getfavDetails();
  }
  favorites:Favorite[]=[];
  getfavDetails(){
    this.service.getAllFavoriate().subscribe((data)=>{
      this.favorites=data
    })
  }

  Viewdetails(id:number){
  this.service.GetFavoriate(id).subscribe((data)=>{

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

deleteFav(id:number){
  this.service.DeleteFavoriate(id).subscribe(()=>{
    console.log("deleted...")
    this.ngOnInit()
  })
}

}
