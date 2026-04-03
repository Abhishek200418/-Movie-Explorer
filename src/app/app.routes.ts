import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { MovieCard } from './components/movie-card/movie-card';
import { Favorites } from './components/favorites/favorites';
import { MovieDetails } from './components/movie-details/movie-details';

export const routes: Routes = [
    {path:"", component:Dashboard},
    {path:"movies",component:MovieCard},
    {path:"favorites",component:Favorites},
    {path:"details",component:MovieDetails}

];
