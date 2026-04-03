package com.example.MovieExplorer.Service;

import com.example.MovieExplorer.Model.Movies;
import com.example.MovieExplorer.Repository.MovieRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieService {
    @Autowired
    private MovieRepo repo;

    public List<Movies> getAllMovies(){
        return repo.findAll();
    }

    public Movies getMoviesById(int id){
        return  repo.findById(id).orElse(null);
    }






}
