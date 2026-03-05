import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Poruka } from '../models/poruka';
import { Korisnik } from '../models/korisnik';

@Injectable({
  providedIn: 'root'
})
export class KorisnikService {
  private httpClient = inject(HttpClient)

  constructor() { }

  proveriKorisnickoIme(korisnicko_ime: string) {
    const data = {
      korisnicko_ime: korisnicko_ime
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/proveriKorisnickoIme", data)
  }

  proveriEmailAdresu(mejl: string) {
    const data = {
      mejl: mejl
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/proveriEmailAdresu", data)
  }

  register(korisnik: Korisnik) {
    const formData = new FormData(); 
    formData.append("korisnicko_ime", korisnik.korisnicko_ime); 
    formData.append("lozinka", korisnik.lozinka); 
    formData.append("tip", korisnik.tip);
    formData.append("ime", korisnik.ime); 
    formData.append("prezime", korisnik.prezime); 
    formData.append("kontakt_telefon", korisnik.kontakt_telefon); 
    formData.append("mejl", korisnik.mejl); 
    formData.append("organizacija", korisnik.organizacija); 
    if (korisnik.datum_rodjenja) {
      formData.append("datum_rodjenja", new Date(korisnik.datum_rodjenja).toISOString());
    }
    
    if (korisnik.profilna_slika) { 
      formData.append("profilna_slika", korisnik.profilna_slika); 
    }

    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/register", formData)
  }

  proveriKorisnickoImeILozinku(korisnicko_ime: string, lozinka: string) {
    const data = {
      korisnicko_ime: korisnicko_ime,
      lozinka: lozinka
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/proveriKorisnickoImeILozinku", data)
  }

  promeniLozinkuKorisniku(korisnicko_ime: string, lozinka: string) {
    const data = {
      korisnicko_ime: korisnicko_ime,
      lozinka: lozinka
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/promeniLozinkuKorisniku", data)
  }

  login(korisnicko_ime: string, lozinka: string) {
    const data = {
      korisnicko_ime: korisnicko_ime,
      lozinka: lozinka
    }
    return this.httpClient.post<Korisnik|Poruka>("http://localhost:4000/korisnici/login", data)
  }

  zaboravljenaLozinka(mejl: string) {
    const data = {
      mejl: mejl
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/zaboravljenaLozinka", data)
  }

  postaviNovuLozinku(token: string, novaLozinka: string) {
    const data = {
      token: token,
      novaLozinka: novaLozinka
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/korisnici/postaviNovuLozinku", data)
  }

  dohvatiSveRecenzente() {
    return this.httpClient.get<Korisnik[]>("http://localhost:4000/korisnici/dohvatiSveRecenzente")
  }

  dohvatiKorisnikaSaMejlom(mejl: string) {
    const data = {
      mejl: mejl
    }
    return this.httpClient.post<Korisnik>("http://localhost:4000/korisnici/dohvatiKorisnikaSaMejlom", data)
  }
}
