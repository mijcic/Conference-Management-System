import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OblastService } from '../services/oblast.service';
import { Oblast } from '../models/oblast';
import { Konferencija } from '../models/konferencija';
import { KonferencijaService } from '../services/konferencija.service';
import { Korisnik } from '../models/korisnik';
import { KorisnikService } from '../services/korisnik.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-koordinator',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './koordinator.component.html',
  styleUrl: './koordinator.component.css'
})
export class KoordinatorComponent {
  private oblastService = inject(OblastService)
  private konferencijaService = inject(KonferencijaService)
  private korisnikService = inject(KorisnikService)
  private router = inject(Router)

  nova_konferencija: Konferencija = new Konferencija()
  message = ""

  nova_oblast = ""
  message2 = ""

  sveOblasti: Oblast[] = []
  sviRecenzenti: Korisnik[] = []
  izabraniRecenzenti = "";
  izabraniRecenzent: Korisnik | null = null;
  mejlNeregistrovanogRecenzenta = ""

  sveKonferencije: Konferencija[] = []

  activeSection: string = 'novaKonferencija';

  ngOnInit() {
    this.oblastService.dohvatiSveOblasti().subscribe(data => {
        this.sveOblasti = data
      }
    )

    this.korisnikService.dohvatiSveRecenzente().subscribe(data => {
      this.sviRecenzenti = data
    })

    this.konferencijaService.dohvatiSveKonferencije().subscribe(data => {
      this.sveKonferencije = data
    })
  }

  dodajNovuKonferenciju() {
    if (this.nova_konferencija.naziv != "" && this.nova_konferencija.mesto != "" && this.nova_konferencija.vreme_odrzavanja_od != null && 
    this.nova_konferencija.vreme_odrzavanja_do != null && this.nova_konferencija.pocetak_prijave != null && this.nova_konferencija.zavrsetak_prijave != null && 
    this.nova_konferencija.oblast != "" && this.nova_konferencija.ogranicenje_broj_radova != 0) {
      var pocinjeVelikimSlovomISadrziSamoSlova = /^[A-Z][a-zA-Z\s]*$/;
      var pocinjeVelikimSlovom = /^[A-Z]/;
      if (!pocinjeVelikimSlovom.test(this.nova_konferencija.naziv)) {
        this.message = "Naziv konferencije mora pocinjati velikim slovom!"
      }
      else if (!pocinjeVelikimSlovomISadrziSamoSlova.test(this.nova_konferencija.mesto)) {
        this.message = "Mesto konferencije mora pocinjati velikim slovom i sadrzati samo slova!"
      }
      else if (this.nova_konferencija.ogranicenje_broj_radova < 1 || this.nova_konferencija.ogranicenje_broj_radova > 10) {
        this.message = "Ogranicenje u broju predatih radova po jednom autoru mora biti izmedju 1 i 10"
      }
      else if (this.nova_konferencija.vreme_odrzavanja_od > this.nova_konferencija.vreme_odrzavanja_do) {
        this.message = "Vreme pocetka konferencije ne moze biti nakon vremena zavrsetka konferencije!"
      }
      else if (this.nova_konferencija.pocetak_prijave > this.nova_konferencija.zavrsetak_prijave) {
        this.message = "Vreme pocetka prijave ne moze biti nakon vremena zavrsetka prijave radova!"
      }
      else {
        this.message = ""
        this.nova_konferencija.recenzenti = this.izabraniRecenzenti
        this.konferencijaService.dodajNovuKonferenciju(this.nova_konferencija).subscribe(data => {
          this.message = data.poruka
        })
      }
    }
    else {
      this.message = "Niste popunili sva polja!"
    }
  }

  onOblastChange(event: any) {
    const value = event.target.value;
    const checked = event.target.checked;

    let oblasti = this.nova_konferencija.oblast ? this.nova_konferencija.oblast.split(',') : [];

    if (checked) {
      if (!oblasti.includes(value)) {
        oblasti.push(value);
      }
    } else {
      oblasti = oblasti.filter(o => o != value);
    }

    this.nova_konferencija.oblast = oblasti.join(',');
  }

  dodajNovuOblast() {
    if (this.nova_oblast != "") {
      this.oblastService.dodajNovuOblast(this.nova_oblast).subscribe(data => {
        this.message2 = data.poruka

        this.oblastService.dohvatiSveOblasti().subscribe(data => {
            this.sveOblasti = data
          }
        )
      })
    }
    else {
      this.message2 = "Morate uneti naziv nove oblasti koju dodajete!"
    }
  }

  dodajRecenzenta() {
    if (!this.izabraniRecenzent) {
      this.message = 'Morate izabrati recenzenta.';
      return;
    }

    let mejl = this.izabraniRecenzent.mejl;

    let mejlovi = this.izabraniRecenzenti.split(',').map(m => m.trim()).filter(m => m !== '');

    if (mejlovi.includes(mejl)) {
      this.message = 'Ovaj recenzent je već dodat.';
      return;
    }

    this.izabraniRecenzenti = this.izabraniRecenzenti? this.izabraniRecenzenti + ', ' + mejl : mejl;
    this.izabraniRecenzent = null
    this.message = '';
  }

  dodajNeregistrovanogRecenzenta() {
    let mejl = this.mejlNeregistrovanogRecenzenta?.trim();
    if (!mejl) {
      this.message = 'Unesite mejl neregistrovanog recenzenta.';
      return;
    }

    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(mejl)) {
      this.message = 'Email korisnika mora biti u odgovarajucem formatu! (npr. korisnik@domen.rs)';
      return;
    }

    let mejlovi = this.izabraniRecenzenti.split(',').map(m => m.trim()).filter(m => m != '');

    if (mejlovi.includes(mejl)) {
      this.message = 'Ovaj mejl je već dodat.';
      return;
    }

    this.izabraniRecenzenti = [mejlovi, mejl].join(', ');
    this.mejlNeregistrovanogRecenzenta = '';
    this.message = '';
  }

  otvoriDetalje(konferencija: Konferencija) {
    localStorage.setItem('konferencija', JSON.stringify(konferencija));
    this.router.navigate(['/konferencijaDetalji']);
  }

  setActiveSection(section: string) {
    this.activeSection = section;
  }

  odjaviSe() {
    localStorage.clear();
    this.router.navigate(["/login"]);
  }
}
