import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Konferencija } from '../models/konferencija';
import { Recenzija } from '../models/recenzija';
import { Poruka } from '../models/poruka';
import { Rad } from '../models/rad';

@Injectable({
  providedIn: 'root'
})
export class RecenzijaService {
  private httpClient = inject(HttpClient)

  constructor() { }

  dohvatiRecenzijuZaRecenzentaIKonferenciju(recenzent_mejl: string, konferencija: Konferencija) {
    const data = {
      recenzent_mejl: recenzent_mejl,
      konferencija: konferencija
    }
    return this.httpClient.post<{ brojRecenzija: number }>("http://localhost:4000/recenzije/dohvatiRecenzijuZaRecenzentaIKonferenciju", data)
  }

  posaljiNaRecenziju(recenzija: Recenzija) {
    const data = {
      recenzent_mejl: recenzija.recenzent_mejl,
      rad: recenzija.rad,
      rok: recenzija.rok,
      koordinator: recenzija.koordinator
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/recenzije/posaljiNaRecenziju", data)
  }

  dohvatiSveRecenzijeZaRecenzenta(recenzent_mejl: string) {
    const data = {
      recenzent_mejl: recenzent_mejl
    }
    return this.httpClient.post<Recenzija[]>("http://localhost:4000/recenzije/dohvatiSveRecenzijeZaRecenzenta", data)
  }

  posaljiPdfRecenziju(id: number, recenzent_mejl: string, pdfFile: File, status: string, ocene: any, preporuke: any, komentari: any) {
    const formData = new FormData();
    formData.append('id', id.toString());
    formData.append('recenzent_mejl', recenzent_mejl);
    formData.append('status', status);
    formData.append('ocene', JSON.stringify(ocene));
    formData.append('preporuke', JSON.stringify(preporuke));
    formData.append('komentari', JSON.stringify(komentari));
    return this.httpClient.post<Poruka>("http://localhost:4000/recenzije/posaljiPdfRecenziju", formData)
  } 

  dohvatiSveRecenzijeZaRad(rad: Rad) {
    const data = {
      rad: rad
    }
    return this.httpClient.post<Recenzija[]>("http://localhost:4000/recenzije/dohvatiSveRecenzijeZaRad", data)
  }
}
