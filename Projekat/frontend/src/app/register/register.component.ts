import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { RouterLink } from '@angular/router';
import { Korisnik } from '../models/korisnik';
import { KorisnikService } from '../services/korisnik.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private korisnikService = inject(KorisnikService)

  korisnik: Korisnik = new Korisnik()
  message = ""
  potvrdaLozinke = ""

  register() {
    console.log(this.korisnik)
    if (this.korisnik.korisnicko_ime != "" && this.korisnik.lozinka != "" && this.potvrdaLozinke != "" && this.korisnik.tip != "" && this.korisnik.ime != "" &&
      this.korisnik.prezime != "" && this.korisnik.kontakt_telefon != "" && this.korisnik.mejl != "" && this.korisnik.organizacija != "" && this.korisnik.datum_rodjenja != null
    ) {
      this.message = ""
      var korisnickoImeRegex = /^[a-z0-9_.]{3,}$/;
      if (!korisnickoImeRegex.test(this.korisnik.korisnicko_ime)) {
        this.message = "Korisnicko ime nije u odgovarajucem formatu: mora imati najmanje 3 karaktera i moze sadrzati mala slova, brojeve, donju crtu (_) i tacku(.)!"
      }
      else {
        if (this.korisnik.lozinka != this.potvrdaLozinke) {
          this.message = "Lozinka i potvrda lozinke se ne poklapaju! Unesite potvrdu lozinke opet!"
        }
        else {
          if (this.korisnik.lozinka.length < 6 || this.korisnik.lozinka.length > 12) {
            this.message = "Duzina lozinke mora biti izmedju 6 i 12 karaktera!"
          }
          else {
            var sadrziVelikoSlovo = /[A-Z]/.test(this.korisnik.lozinka);
            if (!sadrziVelikoSlovo) {
              this.message = "Lozinka mora da sadrzi barem jedno veliko slovo!"
            }
            else {
              var sadrziMaloSlovo = /[a-z]/.test(this.korisnik.lozinka);
              if (!sadrziMaloSlovo) {
                this.message = "Lozinka mora da sadrzi barem jedno malo slovo!"
              }
              else {
                var sadrziBroj = /\d/.test(this.korisnik.lozinka);
                if (!sadrziBroj) {
                  this.message = "Lozinka mora da sadrzi barem jedan broj!"
                }
                else {
                  var pocinjeSaSlovom = /^[A-Za-z]/.test(this.korisnik.lozinka);
                  if (!pocinjeSaSlovom) {
                    this.message = "Lozinka mora pocinjati slovom!"
                  }
                  else {
                    var nemaViseOdTriUzastopna = /^(?!.*(.)\1{3,}).+$/.test(this.korisnik.lozinka);
                    if (!nemaViseOdTriUzastopna) {
                      this.message = "Lozinka ne sme sadržati više od tri ista uzastopna karaktera."
                    }
                    else {
                      if (this.korisnik.ime.length < 2) {
                        this.message = "Ime ne sme biti krace od dva karaktera!"
                      }
                      else {
                        var pocinjeVelikimSlovom = /^[A-Z][a-zA-Z]*$/;
                        if (!pocinjeVelikimSlovom.test(this.korisnik.ime)) {
                          this.message = "Ime korisnika mora pocinjati velikim slovom i sadrzati samo slova!"
                        }
                        else {
                          if (this.korisnik.prezime.length < 2) {
                            this.message = "Prezime ne sme biti krace od dva karaktera!"
                          }
                          else {
                            if (!pocinjeVelikimSlovom.test(this.korisnik.prezime)) {
                              this.message = "Prezime korisnika mora pocinjati velikim slovom i sadrzati samo slova!"
                            }
                            else {
                              var telefonRegex = /^(\+?[1-9][0-9]{5,14}|0[0-9]{5,9})$/.test(this.korisnik.kontakt_telefon);
                              var samoCifre = /^\d+$/.test(this.korisnik.kontakt_telefon.replace('+',''));
                              if (!telefonRegex) {
                                this.message = "Kontakt telefon korisnika nije u odgovarajucem formatu!"
                              }
                              else if (!samoCifre) {
                                this.message = "Kontakt telefon korisnika mora sadrzati samo cifre!"
                              }
                              else {
                                var proveraEMail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(this.korisnik.mejl);
                                if (!proveraEMail) {
                                  this.message = "Email korisnika mora biti u odgovarajucem formatu! (npr. korisnik@domen.rs)"
                                }
                                else {
                                  this.korisnikService.proveriKorisnickoIme(this.korisnik.korisnicko_ime).subscribe(data => {
                                    if (data.poruka == "Vec postoji!") {
                                      this.message = "Korisnik sa ovim korisnickim imenom vec postoji!"
                                    }
                                    else {
                                      this.korisnikService.proveriEmailAdresu(this.korisnik.mejl).subscribe(data => {
                                        if (data.poruka == "Vec postoji!") {
                                          this.message = "Korisnik sa ovom email adresom vec postoji!"
                                        }
                                        else {
                                          this.korisnikService.register(this.korisnik).subscribe({
                                            next: (data) => {
                                              this.message = data.poruka;
                                              this.korisnik = new Korisnik()
                                              this.potvrdaLozinke = ""
                                              this.korisnik.profilna_slika = null
                                            },
                                            error: (err: any) => {
                                              this.message = "Doslo je do greske prilikom registracije!";
                                            }
                                          }); 
                                        }
                                      })
                                    }
                                  })
                                }
                              }
                            }
                          } 
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    else {
      this.message = "Niste uneli sve podatke u formu!"
    }
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      this.message = "Dozvoljeni su samo JPG i PNG formati za profilnu sliku korisnika!"
      event.target.value = ""; 
      return;
    }

    const img = new Image();
    img.onload = () => {
      if (img.width < 100 || img.height < 100 || img.width > 300 || img.height > 300) {
        this.message = "Slika mora biti između 100x100px i 300x300px!"
        event.target.value = ""; 
        return;
      }
    }

    this.korisnik.profilna_slika = file;

    img.src = URL.createObjectURL(file);
    this.message = ""
  }

  onTipChange(event: any) {
    const value = event.target.value;
    const checked = event.target.checked;

    let tipovi = this.korisnik.tip ? this.korisnik.tip.split(',') : [];

    if (checked) {
      if (!tipovi.includes(value)) {
        tipovi.push(value);
      }
    } else {
      tipovi = tipovi.filter(t => t !== value);
    }

    this.korisnik.tip = tipovi.join(',');
  }
}
