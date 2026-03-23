import { Component, input } from '@angular/core';
import { Personnage } from '../../modeles/personnage.modele';

@Component({
  selector: 'app-carte-personnage',
  standalone: true,
  template: `
    <div class="carte">
      <div class="image-container">
        <img [src]="personnage().image" [alt]="personnage().name">
      </div>
      <div class="contenu">
        <h3 class="nom">{{ personnage().name }}</h3>
        <p class="race-genre">{{ personnage().race }} - {{ personnage().gender }}</p>
        
        <div class="stats">
          <div class="stat">
            <span class="label">Base KI:</span>
            <span class="valeur">{{ personnage().ki }}</span>
          </div>
          <div class="stat">
            <span class="label">Total KI:</span>
            <span class="valeur">{{ personnage().maxKi }}</span>
          </div>
          <div class="stat">
            <span class="label">Affiliation:</span>
            <span class="valeur">{{ personnage().affiliation }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .carte {
      background-color: #3c3e44;
      border-radius: 0.5rem;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 100%;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
      transition: transform 0.2s ease;
      
      &:hover {
        transform: translateY(-5px);
      }

      .image-container {
        background: white url('https://web.dragonball-api.com/assets/img/background-card.png') center/cover;
        height: 250px;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 1rem;

        img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          filter: drop-shadow(0 10px 10px rgba(0,0,0,0.5));
        }
      }

      .contenu {
        padding: 1.25rem;
        color: white;

        .nom {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 800;
          color: #f8f8f8;
        }

        .race-genre {
          margin: 0.25rem 0 1rem;
          font-size: 0.9rem;
          color: #9e9e9e;
          font-weight: 500;
        }

        .stats {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;

          .stat {
            display: flex;
            flex-direction: column;

            .label {
              font-size: 0.8rem;
              font-weight: 700;
              color: #eeae10;
              text-transform: uppercase;
            }

            .valeur {
              font-size: 1rem;
              color: #f5f5f5;
            }
          }
        }
      }
    }
  `
})
export class CartePersonnage {
  personnage = input.required<Personnage>();
}
