package com.example.MovieExplorer.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
@Entity
@Getter
@Setter
public class Favorites {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String title;
    private String poster;
    private int year;
    @ManyToOne
    @JoinColumn(name = "movie_id")
    @JsonIgnore
    private Movies movie;
}
