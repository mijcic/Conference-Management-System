import { Component, inject, Pipe } from '@angular/core';
import { Konferencija } from '../models/konferencija';
import { KonferencijaService } from '../services/konferencija.service';
import { FormsModule } from '@angular/forms';
import { Korisnik } from '../models/korisnik';
import { Rad } from '../models/rad';
import { RadService } from '../services/rad.service';
import { Poziv } from '../models/poziv';
import { Recenzija } from '../models/recenzija';
import { RecenzijaService } from '../services/recenzija.service';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-registered-user',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registered-user.component.html',
  styleUrl: './registered-user.component.css'
})
export class RegisteredUserComponent {
  private konferencijaService = inject(KonferencijaService)
  private radService = inject(RadService)
  private recenzijaService = inject(RecenzijaService)
  private router = inject(Router)

  activeSection: string = 'info';

  ulogovan: Korisnik = new Korisnik()
  step = 1
  
  sveKonferencijeOtvoreneZaPredaju: Konferencija[] = []
  sveOblastiKonferencije = []

  konferencija: Konferencija = new Konferencija()
  rad: Rad = new Rad()
  fajl: File|null = null
  autor = ""
  autorKorespodencija = ""

  postojeciRad: Rad = new Rad()

  sviMojiPozivi: Poziv[] = []

  message = ""

  sveZaRecenziju: Recenzija[] = []

  sveKonferencije: Konferencija[] = []
  sviRadovi: Rad[] = []

  filter = { naslov: '', oblast: '', autor: '' };
  selectedView: 'konferencije' | 'radovi' = 'konferencije';

  ngOnInit() {
    let korisnik = localStorage.getItem('ulogovan');
    if (korisnik != null) this.ulogovan = JSON.parse(korisnik);

    this.konferencijaService.dohvatiSveKonferencijeOtvoreneZaPredaju().subscribe(data => {
      this.sveKonferencijeOtvoreneZaPredaju = data
      console.log(this.sveKonferencijeOtvoreneZaPredaju)
    })

    this.konferencijaService.dohvatiPoziveZaRecenzenta(this.ulogovan.mejl).subscribe(data => {
      this.sviMojiPozivi = data
    })

    this.recenzijaService.dohvatiSveRecenzijeZaRecenzenta(this.ulogovan.mejl).subscribe(data => {
      this.sveZaRecenziju = data
    })

    this.konferencijaService.dohvatiSveKonferencije().subscribe(data => {
      this.sveKonferencije = data
      console.log(this.sveKonferencije)
    })

    this.radService.dohvatiSveRadove().subscribe(data => {
      this.sviRadovi = data
    })
  }

  onOblastChange(event: any) {
    const value = event.target.value;
    const checked = event.target.checked;

    let izabraneOblasti = this.rad.oblast ? this.rad.oblast.split(',') : [];

    if (checked) {
      if (!izabraneOblasti.includes(value)) {
        izabraneOblasti.push(value);
      }
    } else {
      izabraneOblasti = izabraneOblasti.filter(o => o != value);
    }

    this.rad.oblast = izabraneOblasti.join(',');
  }

  goToStep2() {
    if (this.rad.naslov != "" && this.rad.kljucne_reci != "" && this.rad.oblast != "" && this.rad.apstrakt != "") {
      var pocinjeVelikimSlovom = /^[A-Z]/;
      if (!pocinjeVelikimSlovom.test(this.rad.naslov)) {
        this.message = "Naslov rada mora pocinjati velikim slovom!"
      }
      else {
        this.step = 2
        this.message = ""
      }
    }
    else {
      this.message = "Niste uneli sve podatke u formu!"
    }
  }

  dodajAutora() {
    if (this.autor != "") {
      let sviAutori = this.rad.svi_autori ? this.rad.svi_autori.split(',') : [];

      if (sviAutori.includes(this.autor)) {
        this.message = "Ovaj autor je vec dodat u listu autora!"
      }
      else if (this.autor.includes(',')) {
        this.message = "Autore u listu dodajte jednog po jednog!"
      }
      else {
        sviAutori.push(this.autor)
      }

      this.autor = ""
      this.rad.svi_autori = sviAutori.join(',')
    }
    else {
      this.message = "Unesite ime autora!"
    }
  }

  dodajAutoraZaKorespodenciju() {
    if (this.autorKorespodencija != "") {
      let sviAutori = this.rad.svi_autori ? this.rad.svi_autori.split(',') : [];
      let sviAutoriZaKorespodenciju = this.rad.autori_za_korespodenciju ? this.rad.autori_za_korespodenciju.split(',') : [];

      if (!sviAutori.includes(this.autorKorespodencija)) {
        this.message = "Autor za korespodenciju mora biti autor koji se nalazi u listi svih autora!"
      }
      else if (sviAutoriZaKorespodenciju.includes(this.autorKorespodencija)) {
        this.message = "Ovaj autor je vec dodat u listu autora za korespodenciju!"
      }
      else if (this.autorKorespodencija.includes(',')) {
        this.message = "Autore u listu za korespodenciju dodajte jednog po jednog!"
      }
      else {
        sviAutoriZaKorespodenciju.push(this.autorKorespodencija)
      }

      this.autorKorespodencija = ""
      this.rad.autori_za_korespodenciju = sviAutoriZaKorespodenciju.join(',')
    }
    else {
      this.message = "Unesite ime autora!"
    }
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const validTypes = ['application/pdf'];
    if (!validTypes.includes(file.type)) {
      this.message = "Dozvoljen je samo PDF format fajla!";
      event.target.value = ""; 
      return;
    }

    this.rad.fajl = file;
    this.message = "";
  }

  posaljiRad() {
    if (this.rad.svi_autori != "" && this.rad.autori_za_korespodenciju != "") {
      this.rad.autor_koji_salje = this.ulogovan
      this.rad.datum_slanja = new Date()
      this.rad.konferencija = this.konferencija
      this.radService.dodajRad(this.rad).subscribe(data => {
        this.message = data.poruka
      })
    }
    else {
      this.message = "Niste uneli sva polja!"
    }
  }

  onKonferencijaChange() {
    if (!this.konferencija || this.konferencija.id == 0) return;

    this.radService.dohvatiRadKorisnikaZaKonferenciju(this.ulogovan, this.konferencija).subscribe(data => {
      this.postojeciRad = data
      console.log(this.postojeciRad.status)
    })
  }

  onOblastChangeIzmena(event: any) {
    const value = event.target.value;
    const checked = event.target.checked;

    let izabraneOblasti = this.postojeciRad.oblast ? this.postojeciRad.oblast.split(',') : [];

    if (checked) {
      if (!izabraneOblasti.includes(value)) {
        izabraneOblasti.push(value);
      }
    } else {
      izabraneOblasti = izabraneOblasti.filter(o => o != value);
    }

    this.postojeciRad.oblast = izabraneOblasti.join(',');
  }

  dodajAutoraIzmena() {
    if (this.autor != "") {
      let sviAutori = this.postojeciRad.svi_autori ? this.postojeciRad.svi_autori.split(',') : [];

      if (sviAutori.includes(this.autor)) {
        this.message = "Ovaj autor je vec dodat u listu autora!"
      }
      else if (this.autor.includes(',')) {
        this.message = "Autore u listu dodajte jednog po jednog!"
      }
      else {
        sviAutori.push(this.autor)
      }

      this.autor = ""
      this.postojeciRad.svi_autori = sviAutori.join(',')
    }
    else {
      this.message = "Unesite ime autora!"
    }
  }

  dodajAutoraZaKorespodencijuIzmena() {
    if (this.autorKorespodencija != "") {
      let sviAutori = this.postojeciRad.svi_autori ? this.postojeciRad.svi_autori.split(',') : [];
      let sviAutoriZaKorespodenciju = this.postojeciRad.autori_za_korespodenciju ? this.postojeciRad.autori_za_korespodenciju.split(',') : [];

      if (!sviAutori.includes(this.autorKorespodencija)) {
        this.message = "Autor za korespodenciju mora biti autor koji se nalazi u listi svih autora!"
      }
      else if (sviAutoriZaKorespodenciju.includes(this.autorKorespodencija)) {
        this.message = "Ovaj autor je vec dodat u listu autora za korespodenciju!"
      }
      else if (this.autorKorespodencija.includes(',')) {
        this.message = "Autore u listu za korespodenciju dodajte jednog po jednog!"
      }
      else {
        sviAutoriZaKorespodenciju.push(this.autorKorespodencija)
      }

      this.autorKorespodencija = ""
      this.postojeciRad.autori_za_korespodenciju = sviAutoriZaKorespodenciju.join(',')
    }
    else {
      this.message = "Unesite ime autora!"
    }
  }

  onFileSelectedIzmena(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const validTypes = ['application/pdf'];
    if (!validTypes.includes(file.type)) {
      this.message = "Dozvoljen je samo PDF format fajla!";
      event.target.value = ""; 
      return;
    }

    if (this.postojeciRad.istorija_fajlova.length >= this.konferencija.ogranicenje_broj_radova) {
      this.message = "Maksimalan broj radova koji se moze poslati je " + this.konferencija.ogranicenje_broj_radova + "!";
      event.target.value = "";
      this.postojeciRad.fajl = null;
    }
    else {
      this.postojeciRad.fajl = file;
      this.message = "";
    } 
  }

  izmeniRad() {
    if (this.postojeciRad.naslov != "" && this.postojeciRad.kljucne_reci != "" && this.postojeciRad.oblast != "" && this.postojeciRad.apstrakt != ""
      && this.postojeciRad.svi_autori != "" && this.postojeciRad.autori_za_korespodenciju != "") {
      var pocinjeVelikimSlovom = /^[A-Z]/;
      if (!pocinjeVelikimSlovom.test(this.postojeciRad.naslov)) {
        this.message = "Naslov rada mora pocinjati velikim slovom!"
      }
      else {
        this.radService.izmeniRad(this.postojeciRad).subscribe(data => {
          this.message = data.poruka
        })
      }
    }
    else {
      this.message = "Niste uneli sve podatke u formu!"
    }
  }

  obrisiRad() {
    this.radService.obrisiRad(this.postojeciRad.id).subscribe(data => {
      this.message = data.poruka
    })
  }

  predajRad() {
    this.radService.predajRad(this.postojeciRad.id).subscribe(data => {
      this.message = data.poruka
    })
  }

  sacuvajOcene(poziv: Poziv) {
    this.konferencijaService.sacuvajOceneZaPoziv(poziv).subscribe(data => {
      this.message = data.poruka
    })
  }

  predjiNaFormuZaRecenziju(recenzija: Recenzija) {
    localStorage.setItem('recenzija', JSON.stringify(recenzija));
    this.router.navigate(['/recenzijaForm']);
  }

  setActiveSection(section: string) {
    this.activeSection = section;
  }

  odjaviSe() {
    localStorage.clear();
    this.router.navigate(["/login"]);
  }

  pretraziRadove(event: Event): void {
    event.preventDefault();

    const naslov = this.filter.naslov.toLowerCase();
    const oblast = this.filter.oblast.toLowerCase();
    const autor = this.filter.autor.toLowerCase();

    this.sviRadovi = this.sviRadovi.filter(rad =>
      (naslov ? rad.naslov.toLowerCase().includes(naslov) : true) &&
      (oblast ? rad.oblast.toLowerCase().includes(oblast) : true) &&
      (autor ? rad.svi_autori.toLowerCase().includes(autor) : true)
    );
  }

  statusKonferencije(konf: Konferencija): string {
    const now = new Date();
    const start = konf.vreme_odrzavanja_od ? new Date(konf.vreme_odrzavanja_od) : null;
    const end = konf.vreme_odrzavanja_do ? new Date(konf.vreme_odrzavanja_do) : null;

    if (!start || !end) {
      return '';
    }

    if (now > end) {
      return 'past-conference';      
    } else if (now >= start && now <= end) {
      return 'ongoing-conference';  
    } else {
      return 'future-conference';    
    }
  }
}
