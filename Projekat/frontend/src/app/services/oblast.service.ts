import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Poruka } from '../models/poruka';
import { Oblast } from '../models/oblast';

@Injectable({
  providedIn: 'root'
})
export class OblastService {
  private httpClient = inject(HttpClient)

  constructor() { }

  dodajNovuOblast(naziv: string) {
    const data = {
      naziv: naziv
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/oblasti/dodajNovuOblast", data)
  }

  dohvatiSveOblasti() {
    return this.httpClient.get<Oblast[]>("http://localhost:4000/oblasti/dohvatiSveOblasti")
  }
}
