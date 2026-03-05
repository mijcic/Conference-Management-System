import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Rad } from '../models/rad';
import { Poruka } from '../models/poruka';
import { Korisnik } from '../models/korisnik';
import { Konferencija } from '../models/konferencija';

@Injectable({
  providedIn: 'root'
})
export class RadService {
  private httpClient = inject(HttpClient)

  constructor() { }

  dodajRad(rad: Rad) {
    const formData = new FormData(); 
    formData.append("naslov", rad.naslov); 
    formData.append("kljucne_reci", rad.kljucne_reci); 
    formData.append("oblast", rad.oblast);
    formData.append("apstrakt", rad.apstrakt); 
    formData.append("svi_autori", rad.svi_autori); 
    formData.append("autori_za_korespodenciju", rad.autori_za_korespodenciju); 
    formData.append("autor_koji_salje", JSON.stringify(rad.autor_koji_salje)); 
    formData.append("konferencija", JSON.stringify(rad.konferencija)); 

    if (rad.datum_slanja) {
      formData.append("datum_slanja", new Date(rad.datum_slanja).toISOString());
    }
    
    if (rad.fajl) { 
      formData.append("fajl", rad.fajl); 
    }

    return this.httpClient.post<Poruka>("http://localhost:4000/radovi/dodajRad", formData)
  }

  dohvatiRadKorisnikaZaKonferenciju(autor_koji_salje: Korisnik, konferencija: Konferencija) {
    const data = {
      autor_koji_salje: autor_koji_salje,
      konferencija: konferencija
    }
    return this.httpClient.post<Rad>("http://localhost:4000/radovi/dohvatiRadKorisnikaZaKonferenciju", data)
  }

  izmeniRad(rad: Rad) {
    const formData = new FormData(); 
    formData.append("id", rad.id.toString());
    formData.append("naslov", rad.naslov); 
    formData.append("kljucne_reci", rad.kljucne_reci); 
    formData.append("oblast", rad.oblast);
    formData.append("apstrakt", rad.apstrakt); 
    formData.append("svi_autori", rad.svi_autori); 
    formData.append("autori_za_korespodenciju", rad.autori_za_korespodenciju); 

    if (rad.datum_slanja) {
      formData.append("datum_slanja", new Date(rad.datum_slanja).toISOString());
    }
    
    if (rad.fajl) { 
      formData.append("fajl", rad.fajl); 
    }

    return this.httpClient.post<Poruka>("http://localhost:4000/radovi/izmeniRad", formData)
  }

  obrisiRad(id: number) {
    const data = {
      id: id
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/radovi/obrisiRad", data)
  }

  predajRad(id: number) {
    const data = {
      id: id
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/radovi/predajRad", data)
  }

  dohvatiSveRadoveZaKonferenciju(konferencija: Konferencija) {
    const data = {
      konferencija: konferencija
    }
    return this.httpClient.post<Rad[]>("http://localhost:4000/radovi/dohvatiSveRadoveZaKonferenciju", data)
  }

  prihvatiRad(id: number) {
    const data = {
      id: id
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/radovi/prihvatiRad", data)
  }

  odbijRad(id: number) {
    const data = {
      id: id
    }
    return this.httpClient.post<Poruka>("http://localhost:4000/radovi/odbijRad", data)
  }

  dohvatiSveRadove() {
    return this.httpClient.get<Rad[]>("http://localhost:4000/radovi/dohvatiSveRadove")
  }
}
