import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Konferencija } from '../models/konferencija';
import { Poruka } from '../models/poruka';
import { Poziv } from '../models/poziv';

@Injectable({
  providedIn: 'root'
})
export class KonferencijaService {
  private httpClient = inject(HttpClient)

  constructor() { }

  dodajNovuKonferenciju(konferencija: Konferencija) {
    const data = {
      naziv: konferencija.naziv,
      mesto: konferencija.mesto,
      vreme_odrzavanja_od: konferencija.vreme_odrzavanja_od,
      vreme_odrzavanja_do: konferencija.vreme_odrzavanja_do,
      pocetak_prijave: konferencija.pocetak_prijave,
      zavrsetak_prijave: konferencija.zavrsetak_prijave,
      oblast: konferencija.oblast,
      ogranicenje_broj_radova: konferencija.ogranicenje_broj_radova,
      recenzenti: konferencija.recenzenti
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/konferencije/dodajNovuKonferenciju", data)
  }

  dohvatiSveKonferencijeOtvoreneZaPredaju() {
    return this.httpClient.get<Konferencija[]>("http://localhost:4000/konferencije/dohvatiSveKonferencijeOtvoreneZaPredaju")
  }

  dohvatiSveKonferencije() {
    return this.httpClient.get<Konferencija[]>("http://localhost:4000/konferencije/dohvatiSveKonferencije")
  }

  dohvatiPoziveZaRecenzenta(recenzent_mejl: string) {
    const data = {
      recenzent_mejl: recenzent_mejl
    }
    return this.httpClient.post<Poziv[]>("http://localhost:4000/konferencije/dohvatiPoziveZaRecenzenta", data)
  }

  sacuvajOceneZaPoziv(poziv: Poziv) {
    const data = {
      recenzent_mejl: poziv.recenzent_mejl,
      konferencija: poziv.konferencija,
      oblasti_ocene: poziv.oblasti_ocene
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/konferencije/sacuvajOceneZaPoziv", data)
  }

  dohvatiPozivZaRecenzentaIKonferenciju(recenzent_mejl: string, konferencija: Konferencija) {
    const data = {
      recenzent_mejl: recenzent_mejl,
      konferencija: konferencija
    }
    return this.httpClient.post<Poziv>("http://localhost:4000/konferencije/dohvatiPozivZaRecenzentaIKonferenciju", data)
  }
}
