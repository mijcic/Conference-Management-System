import { Component, inject } from '@angular/core';
import { Konferencija } from '../models/konferencija';
import { Rad } from '../models/rad';
import { RadService } from '../services/rad.service';
import { Korisnik } from '../models/korisnik';
import { KorisnikService } from '../services/korisnik.service';
import { KonferencijaService } from '../services/konferencija.service';
import { RecenzijaService } from '../services/recenzija.service';
import { Recenzija } from '../models/recenzija';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-konferencija-detalji',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './konferencija-detalji.component.html',
  styleUrl: './konferencija-detalji.component.css'
})
export class KonferencijaDetaljiComponent {
  private router = inject(Router)
  private radService = inject(RadService)
  private korisnikService = inject(KorisnikService)
  private konferencijaService = inject(KonferencijaService)
  private recenzijaService = inject(RecenzijaService)

  ulogovan: Korisnik = new Korisnik()
  konferencija: Konferencija = new Konferencija()

  sviRadoviZaKonferenciju: Rad[] = []
  recenzentiZaKonferenciju: string[] = []
  recenzentiZaKonferencijuObj: (Korisnik | string)[] = []
  oblasti: string[] = []
  odabraniRecenzenti: { [radId: number]: string } = {}
  oceneRecenzenata: Record<string, Record<string, number>> = {};
  brojRecenzijaPoRecenzentu: { [mejl: string]: number } = {};
  rokZaRecenziju: Date | null = null
  radoviIRecenzije: { [radId: number]: Recenzija[] } = {};
  noviRok: { [radId: number]: Date | null } = {};
  recenzentiMap: { [mejl: string]: Korisnik | null } = {};

  sortField: 'id' | 'naslov' | 'prosek' = 'id';
  sortDirection: 'asc' | 'desc' = 'asc';
  sortiraniRadoviArray: Rad[] = [];

  message = ""

  activeSection: string = 'detalji'

  selectedWorkIdForReview: number | null = null;
  selectedWork: any = null;

  ngOnInit() {
    let korisnik = localStorage.getItem('ulogovan');
    if (korisnik != null) this.ulogovan = JSON.parse(korisnik);

    let k = localStorage.getItem('konferencija');
    if (k != null) {
      this.konferencija = JSON.parse(k);
      
      if (this.konferencija.recenzenti) {
        this.recenzentiZaKonferenciju = this.konferencija.recenzenti.split(",").map(r => r.trim());
      } else {
        this.recenzentiZaKonferenciju = [];
      }
      this.oblasti = this.konferencija.oblast.split(",")

      for (let rec of this.recenzentiZaKonferenciju) {
        this.korisnikService.dohvatiKorisnikaSaMejlom(rec).subscribe(data => {
          if (data != null) {
            this.recenzentiZaKonferencijuObj.push(data)
          }
          else {
            this.recenzentiZaKonferencijuObj.push(rec.trim())
          }
        })

        this.konferencijaService.dohvatiPozivZaRecenzentaIKonferenciju(rec.trim(), this.konferencija).subscribe(data => {
          let mapaOcena: Record<string, number> = {}
          if (data && Array.isArray(data.oblasti_ocene)) {
            for (let o of data.oblasti_ocene) {
              mapaOcena[o.oblast] = o.ocena;
            }
          }
          this.oceneRecenzenata[rec] = mapaOcena;
        })

        this.korisnikService.dohvatiKorisnikaSaMejlom(rec).subscribe(user => {
          this.recenzentiMap[rec] = user;
        });

        this.recenzijaService.dohvatiRecenzijuZaRecenzentaIKonferenciju(rec, this.konferencija).subscribe(data => {
          this.brojRecenzijaPoRecenzentu[rec] = Number(data.brojRecenzija) || 0;
        });
      }
    }

    this.radService.dohvatiSveRadoveZaKonferenciju(this.konferencija).subscribe(data => {
      this.sviRadoviZaKonferenciju = data
      this.sortiraniRadoviArray = data;

      for (let rad of this.sviRadoviZaKonferenciju) {
        this.recenzijaService.dohvatiSveRecenzijeZaRad(rad).subscribe(data => {
          this.radoviIRecenzije[rad.id] = data
        })
      }
      console.log(this.radoviIRecenzije)
    })
  }

  isKorisnik(r: any): r is Korisnik {
    return r && typeof r == 'object' && 'ime' in r && 'prezime' in r;
  }

  isString(r: any): r is string {
    return typeof r == 'string';
  }

  odaberiRecenzenta(rad: Rad, recenzent: any) {
    console.log(recenzent)
    const mejl = this.isString(recenzent) ? recenzent : recenzent.mejl;
    const imePrezime = this.isKorisnik(recenzent) ? recenzent.ime + ' ' + recenzent.prezime : '';

    const sviAutori = rad.svi_autori.split(',').map(a => a.trim());
    const autoriKoresp = rad.autori_za_korespodenciju.split(',').map(a => a.trim());
    
    if (sviAutori.includes(imePrezime) || autoriKoresp.includes(imePrezime)) {
      this.message = 'Ne možeš dodati recenzenta koji je autor rada da ocenjuje rad!';
      return;
    }

    if (sviAutori.includes(mejl) || autoriKoresp.includes(mejl)) {
      this.message = 'Ne možeš dodati recenzenta koji je autor rada da ocenjuje rad!';
      return;
    }

    if (this.odabraniRecenzenti[rad.id]) {
      let niz = this.odabraniRecenzenti[rad.id].split(',').map(x => x.trim());
      if (niz.includes(mejl)) {
        niz = niz.filter(x => x != mejl); 
      } else {
        if (niz.length >= 3) {
          this.message = 'Ne možeš dodati više od 3 recenzenta za ocenjivanje jednog rada!';
          return;
        }
        niz.push(mejl); 
      }
      this.odabraniRecenzenti[rad.id] = niz.join(',');
    } else {
      this.odabraniRecenzenti[rad.id] = mejl;
    }
    this.message = ""
  }

  getOcenaZaRecenzenta(recenzentMejl: string, oblast: string): string {
    if (!recenzentMejl) return '-';
    const ocene = this.oceneRecenzenata[recenzentMejl];
    return ocene && ocene[oblast] ? ocene[oblast].toString() : '-';
  }

  jeOdabran(rad: Rad, recenzent: any): boolean {
    const mejl = this.isString(recenzent) ? recenzent : recenzent.mejl;
    const imePrezime = this.isKorisnik(recenzent) ? recenzent.ime + ' ' + recenzent.prezime : '';

    const sviAutori = rad.svi_autori.split(',').map(a => a.trim());
    const autoriKoresp = rad.autori_za_korespodenciju.split(',').map(a => a.trim());

    if (sviAutori.includes(imePrezime) || autoriKoresp.includes(imePrezime)) {
      return false;
    }

    const odabrani = this.odabraniRecenzenti[rad.id];
    if (!odabrani || odabrani.trim() === '') return false;

    return odabrani.split(',').map(x => x.trim()).includes(mejl);
  }

  brojDosadasnjihRecenzija(recenzent: any): number {
    const mejl = this.isString(recenzent) ? recenzent : recenzent.mejl;

    if (this.brojRecenzijaPoRecenzentu[mejl] != undefined) {
      return this.brojRecenzijaPoRecenzentu[mejl];
    }

    this.recenzijaService.dohvatiRecenzijuZaRecenzentaIKonferenciju(mejl, this.konferencija).subscribe(data => {
      this.brojRecenzijaPoRecenzentu[mejl] = Number(data) || 0;
    });

    return this.brojRecenzijaPoRecenzentu[mejl]; 
  }

  posaljiNaRecenziju(rad: Rad) {
    console.log(rad.id);

    const recenzenti = this.odabraniRecenzenti[rad.id];
    if (!recenzenti) {
      this.message = "Morate odabrati barem dva recenzenta!";
      return;
    }

    let niz = recenzenti.split(',').map(x => x.trim());
    if (niz.length < 2 || niz.length > 3) {
      this.message = "Odaberite dva do tri recenzenta kojima biste poslali rad na recenziju!";
      return;
    }
    else if (this.rokZaRecenziju == null) {
      this.message = "Morate uneti rok za recenziju!"
    }
    else if (new Date(this.rokZaRecenziju) < new Date()) {
      this.message = "Unesite datum za rok za recenziju koji nije prosao!"
    }
    else {
      for (let rec of niz) {
        let recenzija = new Recenzija()
        recenzija.recenzent_mejl = rec
        recenzija.rad = rad
        recenzija.rok = this.rokZaRecenziju
        recenzija.koordinator = this.ulogovan
        this.recenzijaService.posaljiNaRecenziju(recenzija).subscribe(data => {
          this.message = data.poruka
        })
      }
      this.rokZaRecenziju = null
    }
  }

  brojZavrsenihRecenzija(radId: number): number {
    const recenzije = this.radoviIRecenzije[radId] || [];
    return recenzije.filter(r => r.status == 'poslato koordinatoru').length;
  }

  brojUkupnoRecenzija(radId: number): number {
    const recenzije = this.radoviIRecenzije[radId] || [];
    return recenzije.length;
  }

  jeRokProsao(radId: number): boolean {
    const recenzije = this.radoviIRecenzije[radId] || [];
    if (recenzije.length == 0) return false;

    if (recenzije[0].rok) {
      const rok = new Date(recenzije[0].rok);
      return rok < new Date();
    }
    return false
  }

  posaljiDodatnomRecenzentu(rad: Rad) {
    const recenzenti = this.odabraniRecenzenti[rad.id];
    if (!recenzenti) {
      this.message = "Morate odabrati dodatnog recenzenta!";
      return;
    }

    const niz = recenzenti.split(',').map(x => x.trim());
    const noviRok = this.noviRok[rad.id];

    if (!noviRok) {
      this.message = "Unesite novi rok za dodatnu recenziju!";
      return;
    }
    if (new Date(noviRok) < new Date()) {
      this.message = "Novi rok mora biti u budućnosti!";
      return;
    }

    for (let rec of niz) {
      const vecPostoji = (this.radoviIRecenzije[rad.id] || []).some(r => r.recenzent_mejl == rec);
      if (vecPostoji) {
        this.message = "Unesite recenzenta kome rad vec nije poslat na recenziju!";
        continue;
      }

      const recenzija = new Recenzija();
      recenzija.recenzent_mejl = rec;
      recenzija.rad = rad;
      recenzija.rok = noviRok;
      recenzija.koordinator = this.ulogovan;

      this.recenzijaService.posaljiNaRecenziju(recenzija).subscribe(data => {
        this.message = data.poruka;

        this.recenzijaService.dohvatiSveRecenzijeZaRad(rad).subscribe(data => {
          this.radoviIRecenzije[rad.id] = data;
        });
      });
    }

    this.noviRok[rad.id] = null;
  }

  izracunajUkupneBodove(recenzija: Recenzija): number {
    const ocene = Object.values(recenzija.ocene || {});
    if (ocene.length === 0) return 0;
    return ocene.reduce((a, b) => a + (b || 0), 0);
  }

  izracunajProsekZaRad(radId: number): string {
    const recenzije = this.radoviIRecenzije[radId] || [];
    const poslatoKoordinatoru = recenzije.filter(r => r.status === 'poslato koordinatoru');
    if (poslatoKoordinatoru.length === 0) return '0';
    const suma = poslatoKoordinatoru.reduce((acc, r) => acc + this.izracunajUkupneBodove(r), 0);
    return (suma / poslatoKoordinatoru.length).toFixed(2);
  }

  promeniSortiranje(polje: 'id' | 'naslov' | 'prosek') {
    if (this.sortField === polje) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = polje;
      this.sortDirection = 'asc';
    }

    this.sortiraniRadoviArray = this.sviRadoviZaKonferenciju.sort((a, b) => {
      let vredA: number | string;
      let vredB: number | string;

      switch (this.sortField) {
        case 'id':
          vredA = a.id;
          vredB = b.id;
          break;
        case 'naslov':
          vredA = a.naslov.toLowerCase();
          vredB = b.naslov.toLowerCase();
          break;
        case 'prosek':
          vredA = parseFloat(this.izracunajProsekZaRad(a.id));
          vredB = parseFloat(this.izracunajProsekZaRad(b.id));
          break;
      }

      if (vredA < vredB) return this.sortDirection === 'asc' ? -1 : 1;
      if (vredA > vredB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  prihvatiRad(rad: Rad) {
    this.radService.prihvatiRad(rad.id).subscribe(data => {
      this.message = data.poruka
    })
  }

  odbijRad(rad: Rad) {
    this.radService.odbijRad(rad.id).subscribe(data => {
      this.message = data.poruka
    })
  }

  setActiveSection(section: string) {
    this.activeSection = section;
  }

  odjaviSe() {
    localStorage.clear();
    this.router.navigate(["/login"]);
  }

  getOceneZaOblast(rad: Rad, oblast: string): string {
    if (!this.recenzentiZaKonferencijuObj || this.recenzentiZaKonferencijuObj.length === 0) return '-';

    return this.recenzentiZaKonferencijuObj
      .map(r => this.getOcenaZaRecenzenta(this.isString(r) ? r : r.mejl, oblast.trim()))
      .join(' / ');
  }

  getOcenePoRecenzentima(rad: Rad, oblast: string): { recenzent: string, ocena: string }[] {
    return this.recenzentiZaKonferencijuObj.map(r => {
      const mejl = this.isString(r) ? r : r.mejl;
      const ocena = this.getOcenaZaRecenzenta(mejl, oblast.trim());
      return { recenzent: this.isString(r) ? r : `${r.ime} ${r.prezime}`, ocena };
    });
  }

  isRadUOblasti(rad: Rad, oblast: string): boolean {
    const radOblasti = rad.oblast.split(',').map(o => o.trim());
    const trazenaOblast = oblast.trim();
    
    // Proverava da li lista oblasti rada sadrži traženu oblast
    return radOblasti.includes(trazenaOblast);
  }

  prikaziRecenzije(rad: any) {
    this.selectedWorkIdForReview = rad.id;
    this.selectedWork = rad;
    this.message = ""
  }

// Funkcija za povratak na listu radova
  vratiSeNaRadove() {
      this.selectedWorkIdForReview = null;
      this.selectedWork = null;
  }
}
