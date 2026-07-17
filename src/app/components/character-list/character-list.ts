import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CharacterService } from '../../services/character';
import { Character } from '../../models/character.model';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css',
})
export class CharacterList implements OnInit {
  characters: Character[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  totalPages: number = 1;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private characterService: CharacterService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    this.cargarPersonajes(1);
  }

  cargarPersonajes(page: number = 1): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.characterService.getCharacters(page, 10).subscribe({
      next: (respuesta) => {
        console.log('Lista:', respuesta.items?.length, 'personajes');
        this.characters = respuesta.items;
        this.currentPage = respuesta.meta.currentPage;
        this.totalPages = respuesta.meta.totalPages;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse | Error) => {
        console.error('Error lista:', error);
        this.manejarError(error);
      },
    });
  }

  paginaAnterior(): void {
    if (this.currentPage > 1) {
      this.cargarPersonajes(this.currentPage - 1);
    }
  }

  paginaSiguiente(): void {
    if (this.currentPage < this.totalPages) {
      this.cargarPersonajes(this.currentPage + 1);
    }
  }

  buscar(): void {
    const nombre = this.searchTerm.trim();

    if (nombre === '') {
      this.cargarPersonajes();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.characterService.searchByName(nombre).subscribe({
      next: (resultados) => {
        console.log('Búsqueda:', resultados?.length, 'resultados');
        this.characters = resultados;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse | Error) => {
        console.error('Error búsqueda:', error);
        this.manejarError(error);
      },
    });
  }

  private manejarError(error: HttpErrorResponse | Error): void {
    this.isLoading = false;
    this.cdr.detectChanges();
    if (error.name === 'TimeoutError') {
      this.errorMessage = 'Tiempo de espera agotado. El servidor tardo demaciaso en responder.';
    } else if ((error as HttpErrorResponse).status === 0) {
      this.errorMessage = 'No se pudo conectar con el servidor. verifica tu conexion a internet.';
    } else if ((error as HttpErrorResponse).status >= 500) {
      this.errorMessage = 'El servidor no esta disponible en este momento, Intenta mas tarde.';
    } else {
      this.errorMessage = 'Ocurrio un error al obtener los personajes';
    }
  }
}
