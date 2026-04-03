package com.example.MovieExplorer.Controller;

import com.example.MovieExplorer.Model.Favorites;
import com.example.MovieExplorer.Service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:4200/")
public class FavoriteController {
    @Autowired
    private FavoriteService service;
    @PostMapping("favorite")
    public Favorites addFavorites(@RequestBody Favorites favorites){
        return service.addFavorites(favorites);
    }
    @GetMapping("favorite")
    public List<Favorites> getAllFavorites(){
        return service.GetAllFavorites();
    }
    @DeleteMapping("favorite/{id}")
    public void DeleteFav(@PathVariable int id){
        service.DeleteFavorites(id);
    }
    @GetMapping("favorite/{id}")
    public Favorites getFavById(@PathVariable int id){
        return  service.getFavById(id);
    }
}
