import { Injectable } from '@angular/core';
import { Film } from '../model/film.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';  

@Injectable({
  providedIn: 'root',
})
export class FilmService {
  films: Film[] = [
    { id: 1, name: 'Inception', director: 'Christopher Nolan', year: 2010 },
    { id: 2, name: 'The Matrix', director: 'The Wachowskis', year: 1999 },
    { id: 3, name: 'Interstellar', director: 'Christopher Nolan', year: 2014 },
    { id: 4, name: 'Parasite', director: 'Bong Joon-ho', year: 2019 },
    { id: 5, name: 'The Godfather', director: 'Francis Ford Coppola', year: 1972 },
  ];

  constructor(private http: HttpClient) {}

  getAllFilms(): Observable<Film[]> {
    return this.http.get<Film[]>('http://localhost:3000/films');
  }
  addFilm(film: Omit<Film, 'id'>): Observable<Film> {
    return this.http.post<Film>('http://localhost:3000/films', film);
  }
  deleteFilm(id: number): Observable<Film> {
    return this.http.delete<Film>(`http://localhost:3000/films/${id}`);
  }
  editFilm(film: Film): Observable<Film> {
    return this.http.put<Film>(`http://localhost:3000/films/${film.id}`, film);
  }
}
