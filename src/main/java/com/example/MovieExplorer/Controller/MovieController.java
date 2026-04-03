package com.example.MovieExplorer.Controller;

import com.example.MovieExplorer.Model.Movies;
import com.example.MovieExplorer.Service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:4200/")
public class MovieController {
    @Autowired
    private MovieService service;
    @GetMapping("movies")
    public List<Movies> getAllMovies(){
        return  service.getAllMovies();
    }
    @GetMapping("movies/{id}")
    public Movies getMovieByID(@PathVariable int id){
        return service.getMoviesById(id);
    }




}
