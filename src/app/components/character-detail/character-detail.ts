import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { CharacterService } from '../../services/character';
import { CharacterDetail as CharacterDetailModel } from '../../models/character.model';
import { TimeoutError } from 'rxjs';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.css',
})
export class CharacterDetail implements OnInit {
  personaje?: CharacterDetailModel;
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private characterService: CharacterService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.cargarDetalle(Number(idParam));
    }
  }

  cargarDetalle(id: number): void {
    this.isLoading = true;
    this.characterService.getCharacterById(id).subscribe({
      next: (data) => {
        console.log('Detalle:', data.name, '|', data.race);
        this.personaje = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse | Error) => {
        console.error('Error detalle:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
        if (error.name === 'TimeoutError') {
          this.errorMessage = 'Tiempo de espera agotado al buscar el personaje.';
        } else if ((error as HttpErrorResponse).status === 404) {
          this.errorMessage = 'No se encontró ese personaje.';
        } else if ((error as HttpErrorResponse).status === 0) {
          this.errorMessage = 'No se pudo conectar con el servidor.';
        } else {
          this.errorMessage = 'Ocurrió un error al obtener el detalle.';
        }
      },
    });
  }
}
