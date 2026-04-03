package com.example.MovieExplorer.Service;

import com.example.MovieExplorer.Model.Favorites;
import com.example.MovieExplorer.Model.Movies;
import com.example.MovieExplorer.Repository.FavoriteRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class FavoriteService {
    @Autowired
    private FavoriteRepo repo;


    public Favorites addFavorites(Favorites favorites){
        return  repo.save(favorites);
    }
    public List<Favorites> GetAllFavorites(){
        return repo.findAll();
    }
    public void DeleteFavorites(int id){
        repo.deleteById(id);
    }
    public Favorites getFavById(int id){
        return  repo.findById(id).orElse(null);
    }
}
