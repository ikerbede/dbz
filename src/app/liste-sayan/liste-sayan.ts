import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Sayan } from '../models/sayan.model';
import { map } from 'rxjs/internal/operators/map';


@Component({
  selector: 'app-liste-sayan',
  imports: [AsyncPipe],
  templateUrl: './liste-sayan.html',
  styleUrl: './liste-sayan.scss',
})
export class ListeSayan {
private http = inject(HttpClient);
idPage = signal(1);
sayans$ = this.http.get<{ items: Sayan[] }>(`https://dragonball-api.com/api/characters?page=${this.idPage()}&limit=9`)
      .pipe(map(res => res.items));

ngOnInit() {
    this.chargerSayans();
  }

  chargerSayans() {
    this.sayans$ = this.http.get<{ items: Sayan[] }>(`https://dragonball-api.com/api/characters?page=${this.idPage()}&limit=9`)
      .pipe(map(res => res.items));
  }

  increment() {
    this.idPage.update(page => page + 1);
    this.chargerSayans(); 
  }

  decrement() {
    if (this.idPage() > 1) {
      this.idPage.update(page => page - 1);
      this.chargerSayans(); 
    }
  }
}