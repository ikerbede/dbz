import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ReponsePersonnages } from '../modeles/personnage.modele';

@Injectable({
  providedIn: 'root'
})
export class ServicePersonnages {
  private readonly http = inject(HttpClient);
  private readonly urlApi = 'https://dragonball-api.com/api/characters';

  /**
   * Récupère la liste des personnages depuis l'API.
   * @param limite Nombre de personnages à récupérer (par défaut 100 pour tous les avoir)
   */
  getPersonnages(limite: number = 100): Observable<ReponsePersonnages> {
    return this.http.get<ReponsePersonnages>(`${this.urlApi}?limit=${limite}`);
  }
}
