package com.example.MovieExplorer.Repository;

import com.example.MovieExplorer.Model.Favorites;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FavoriteRepo extends JpaRepository<Favorites,Integer> {
}
