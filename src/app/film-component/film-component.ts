import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Film } from '../model/film.model';
import { FilmService } from '../service/film-service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-film-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './film-component.html',
  styleUrls: ['./film-component.css'],
})
export class FilmComponent implements OnInit {
  films: Film[]=[];

  constructor(private filmService: FilmService) {}

  ngOnInit() {
    this.loadFilms();
  }
  loadFilms() {
    this.filmService.getAllFilms().subscribe((data: Film[]) => {
      this.films = data;
    });
  }

  newName: string='';
  newDirector: string='';
  newYear: number=0;
  editingFilm: Film | null = null;
  editName = '';
  editDirector = '';
  editYear: number = 0;

  addFilm() {
    const film: Film = {
      name: this.newName,
      director: this.newDirector,
      year: this.newYear
    };
    this.filmService.addFilm(film).subscribe(() => {
      this.loadFilms();
    });
    this.newName = '';
    this.newDirector = '';
    this.newYear = 0;
  }
  deleteFilm(id: number) {
    this.filmService.deleteFilm(id).subscribe(() => {
      this.loadFilms();
    });

}
editFilm(film: Film) {
    this.editingFilm = film;
    this.editName = film.name;
    this.editDirector = film.director;
    this.editYear = film.year;
  }
  saveEdit() {
    if (!this.editingFilm) {
      return;
    }
    const updated: Film = {
      id: this.editingFilm.id,
      name: this.editName,
      director: this.editDirector,
      year: this.editYear,
    };
    this.filmService.editFilm(updated).subscribe(() => {
      this.loadFilms();
      this.editingFilm = null;
    });
  }
}
