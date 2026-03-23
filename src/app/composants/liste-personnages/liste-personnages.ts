import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicePersonnages } from '../../services/personnage.service';
import { Personnage } from '../../modeles/personnage.modele';
import { CartePersonnage } from '../carte-personnage/carte-personnage';

@Component({
  selector: 'app-liste-personnages',
  standalone: true,
  imports: [CommonModule, CartePersonnage],
  template: `
    <div class="container">
      <div class="recherche-wrapper">
        <input 
          type="text" 
          placeholder="Rechercher un personnage..." 
          (input)="mettreAJourRecherche($any($event.target).value)"
        >
      </div>

      @if (chargement()) {
        <div class="chargement">Chargement des guerriers...</div>
      } @else if (erreur()) {
        <div class="erreur">{{ erreur() }}</div>
      } @else {
        <div class="statistiques">
          {{ personnagesFiltres().length }} personnage(s) trouvé(s)
        </div>
        <div class="grille">
          @for (p of personnagesFiltres(); track p.id) {
            <app-carte-personnage [personnage]="p" />
          }
        </div>
      }
    </div>
  `,
  styles: `
    .container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .recherche-wrapper {
      margin-bottom: 2rem;
      display: flex;
      justify-content: center;

      input {
        width: 100%;
        max-width: 500px;
        padding: 0.8rem 1.2rem;
        border-radius: 2rem;
        border: 2px solid #eeae10;
        background-color: #3c3e44;
        color: white;
        font-size: 1.1rem;
        outline: none;
        transition: box-shadow 0.2s;

        &:focus {
          box-shadow: 0 0 15px rgba(238, 174, 16, 0.4);
        }

        &::placeholder {
          color: #9e9e9e;
        }
      }
    }

    .statistiques {
      color: #eeae10;
      margin-bottom: 1rem;
      font-weight: 500;
    }

    .grille {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }

    .chargement, .erreur {
      text-align: center;
      padding: 3rem;
      font-size: 1.5rem;
      color: white;
    }

    .erreur {
      color: #ff4444;
    }
  `
})
export class ListePersonnages implements OnInit {
  private readonly service = inject(ServicePersonnages);

  personnages = signal<Personnage[]>([]);
  recherche = signal<string>('');
  chargement = signal<boolean>(true);
  erreur = signal<string | null>(null);

  personnagesFiltres = computed(() => {
    const terme = this.recherche().toLowerCase();
    return this.personnages().filter(p => 
      p.name.toLowerCase().includes(terme)
    );
  });

  ngOnInit(): void {
    this.chargerPersonnages();
  }

  mettreAJourRecherche(valeur: string): void {
    this.recherche.set(valeur);
  }

  private chargerPersonnages(): void {
    this.service.getPersonnages(100).subscribe({
      next: (reponse) => {
        this.personnages.set(reponse.items);
        this.chargement.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement:', err);
        this.erreur.set('Impossible de charger les personnages. Réessayez plus tard.');
        this.chargement.set(false);
      }
    });
  }
}
