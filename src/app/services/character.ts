import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { Character, CharacterDetail, PaginatedResponse } from '../models/character.model';

// Es como el rest, aqui se trabajan y consumen los servicios
@Injectable({
  providedIn: 'root',
})
export class CharacterService {
  private baseUrl = 'https://dragonball-api.com/api/characters';
  private readonly TIMEOUT_MS = 8000;

  constructor(private http: HttpClient) {}

  //listado paginado
  getCharacters(page: number = 1, limit: number = 10): Observable<PaginatedResponse<Character>> {
    return this.http
      .get<PaginatedResponse<Character>>(`${this.baseUrl}?page=${page}&limit=${limit}`)
      .pipe(timeout(this.TIMEOUT_MS));
  }

  //detalle personaje
  getCharacterById(id: number): Observable<CharacterDetail> {
    return this.http.get<CharacterDetail>(`${this.baseUrl}/${id}`).pipe(timeout(this.TIMEOUT_MS));
  }

  //Busqueda por nombre
  searchByName(name: string): Observable<Character[]> {
    return this.http
      .get<Character[]>(`${this.baseUrl}?name=${name}`)
      .pipe(timeout(this.TIMEOUT_MS));
  }
}
