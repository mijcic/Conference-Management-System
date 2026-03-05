import { Component, inject } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Recenzija } from '../models/recenzija';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';
import { RecenzijaService } from '../services/recenzija.service';

@Component({
  selector: 'app-recenzija-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './recenzija-form.component.html',
  styleUrl: './recenzija-form.component.css'
})
export class RecenzijaFormComponent {
  private recenzijaService = inject(RecenzijaService)

  ulogovan: Korisnik = new Korisnik()
  recenzija: Recenzija = new Recenzija()

  message = ""
  
  ngOnInit() {
    let korisnik = localStorage.getItem('ulogovan');
    if (korisnik != null) this.ulogovan = JSON.parse(korisnik);

    let rec = localStorage.getItem('recenzija');
    if (rec != null) this.recenzija = JSON.parse(rec);
    console.log(this.recenzija)

    if (!this.recenzija.ocene) {
      this.recenzija.ocene = {
        relevantnost: 0,
        originalnost: 0,
        primenljivost: 0,
        doprinos: 0,
        vecPublikovao: 0,
        konciznost: 0,
        formatiranje: 0,
        reference: 0,
        naslovOdgovara: 0,
        opstaOcena: 0,
        ukupnaOcena: 0
      };
    }

    if (!this.recenzija.preporuke) {
      this.recenzija.preporuke = {
        bezIzmena: false,
        tehnickeIzmene: false,
        naucnoStrucneIzmene: false,
        sustinskeIzmene: false,
        odbijaSe: false
      };
    }

    if (!this.recenzija.komentari) {
      this.recenzija.komentari = {
        primedbeTehnickePrirode: '',
        strucnePrimedbe: '',
        sustinskePrimedbe: '',
        opstiKomentar: ''
      };
    }
  }

  private validacija(): string | null {
    for (let [key, value] of Object.entries(this.recenzija.ocene)) {
      switch (key) {
        case 'relevantnost':
          if (value < 0 || value > 10) return `Polje Relevantnost za konferenciju/sekciju mora biti između 0 i 10.`;
          break;
        case 'originalnost':
          if (value < 0 || value > 10) return `Polje Originalnost teme mora biti između 0 i 10.`;
          break;
        case 'primenljivost':
          if (value < 0 || value > 10) return `Polje Primenljivost rezultata rada mora biti između 0 i 10.`;
          break;
        case 'doprinos':
          if (value < 0 || value > 10) return `Polje Naucni doprinos rada mora biti između 0 i 10.`;
          break;
        case 'vecPublikovao':
          if (value < -20 || value > 0) return `Polje Ponovno publikovanje rada mora biti između -20 i 0.`;
          break;
        case 'konciznost':
          if (value < 0 || value > 10) return `Polje Konciznost i jasnocu izrazavanja mora biti između 0 i 10.`;
          break;
        case 'formatiranje':
          if (value < 0 || value > 10) return `Polje Formatiranje i tehniku mora biti između 0 i 10.`;
          break;
        case 'reference':
          if (value < 0 || value > 5) return `Polje Kvalitet referenci mora biti između 0 i 5.`;
          break;
        case 'naslovOdgovara':
          if (value < 0 || value > 5) return `Polje Naslov odgovara sadržaju rada mora biti između 0 i 5.`;
          break;
        case 'opstaOcena':
          if (value < 0 || value > 30) return `Polje Opsta ocena kvaliteta rada mora biti između 0 i 30.`;
          break;
      }
    }

    if (this.recenzija.preporuke.bezIzmena && (this.recenzija.preporuke.tehnickeIzmene || this.recenzija.preporuke.naucnoStrucneIzmene || 
      this.recenzija.preporuke.sustinskeIzmene || this.recenzija.preporuke.odbijaSe)) {
      return `Selektovali ste polja da se rad prihvata i bez izmene i sa izmenama sto nije moguce!`;
    }

    if (this.recenzija.preporuke.odbijaSe && !this.recenzija.komentari.opstiKomentar) {
      return `Morate uneti komentar ako je rad odbijen u sekciji <i>Opsti komentari</i>.`;
    }
    if (this.recenzija.preporuke.sustinskeIzmene && !this.recenzija.komentari.sustinskePrimedbe) {
      return `Morate uneti komentar za suštinske izmene.`;
    }
    if (this.recenzija.preporuke.tehnickeIzmene && !this.recenzija.komentari.primedbeTehnickePrirode) {
      return `Morate uneti komentar za tehničke primedbe.`;
    }
    if (this.recenzija.preporuke.naucnoStrucneIzmene && !this.recenzija.komentari.strucnePrimedbe) {
      return `Morate uneti komentar za naučno-stručne primedbe.`;
    }

    this.recenzija.ocene.ukupnaOcena = this.recenzija.ocene.relevantnost + this.recenzija.ocene.originalnost + this.recenzija.ocene.primenljivost +
    this.recenzija.ocene.doprinos + this.recenzija.ocene.vecPublikovao + this.recenzija.ocene.konciznost + this.recenzija.ocene.formatiranje + 
    this.recenzija.ocene.reference + this.recenzija.ocene.naslovOdgovara + this.recenzija.ocene.opstaOcena

    return null; 
  }

  private async generisiPdfFajl(): Promise<File> {
    const doc = new jsPDF();
    let y = 10;

    doc.text('Recenzentski formular', 10, y); y += 10;
    doc.text(`Naslov rada: ${this.recenzija.rad?.naslov || ''}`, 10, y); y += 10;
    doc.text(`Oblast rada: ${this.recenzija.rad?.oblast || ''}`, 10, y); y += 10;

    // Iteracija kroz sve input i textarea elemente u formi
    const inputs = document.querySelectorAll<HTMLInputElement>('#pdf-content input');
    inputs.forEach(input => {
      doc.text(`${input.previousElementSibling?.textContent || ''}: ${input.value}`, 10, y);
      y += 10;
    });

    const textareas = document.querySelectorAll<HTMLTextAreaElement>('#pdf-content textarea');
    textareas.forEach(textarea => {
      doc.text(`${textarea.placeholder}: ${textarea.value}`, 10, y);
      y += 10;
    });

    const pdfBlob = doc.output('blob');
    return new File([pdfBlob], `recenzija_${this.recenzija.rad?.naslov || 'rad'}.pdf`, { type: 'application/pdf' });
  }

  // Sacuvaj draft
  async sacuvaj() {
    const pdfFile = await this.generisiPdfFajl();
    this.recenzijaService.posaljiPdfRecenziju(this.recenzija.id, this.ulogovan.mejl, pdfFile, 'draft', this.recenzija.ocene, this.recenzija.preporuke, this.recenzija.komentari).subscribe(data => {
      this.message = data.poruka
    });
  }

  // Posalji finalnu recenziju
  async posalji() {
    const greska = this.validacija();
    if (greska) {
      this.message = greska;
      return;
    }

    const pdfFile = await this.generisiPdfFajl();
    this.recenzijaService.posaljiPdfRecenziju(this.recenzija.id, this.ulogovan.mejl, pdfFile, 'finalna', this.recenzija.ocene, this.recenzija.preporuke, this.recenzija.komentari).subscribe(data => {
      this.message = data.poruka
    });
  }

  // Preuzmi PDF lokalno
  async exportPdf() {
    const pdfFile = await this.generisiPdfFajl();
    const url = URL.createObjectURL(pdfFile);
    const link = document.createElement('a');
    link.href = url;
    link.download = pdfFile.name;
    link.click();
    URL.revokeObjectURL(url);
  }
}
