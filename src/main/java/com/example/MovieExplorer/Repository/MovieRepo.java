package com.example.MovieExplorer.Repository;

import com.example.MovieExplorer.Model.Movies;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MovieRepo extends JpaRepository<Movies,Integer> {
    Movies findByTitle(String title);
}
