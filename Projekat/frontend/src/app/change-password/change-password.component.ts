import { Component, inject } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { KorisnikService } from '../services/korisnik.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent {
  ulogovan: Korisnik = new Korisnik()
  private korisnikService = inject(KorisnikService)
  private router = inject(Router)

  username = ""
  oldPassword = ""
  newPassword = ""
  againNewPassword = ""
  message = ""

  ngOnInit() {
    let korisnik = localStorage.getItem('ulogovan');
    if (korisnik != null) this.ulogovan = JSON.parse(korisnik);
  }

  changePassword() {
    if (this.username == "" || this.oldPassword == "" || this.newPassword == "" || this.againNewPassword == "") {
      this.message = "Niste popunili sva polja forme!"
    }
    else {
      if (this.newPassword != this.againNewPassword) {
        this.message = "Nove lozinke se ne poklapaju — unesite istu lozinku još jednom!"
      }
      else {
        if (this.oldPassword == this.newPassword) {
          this.message = "Stara i nova lozinka ne smeju biti iste!"
        }
        else {
          this.korisnikService.proveriKorisnickoIme(this.username).subscribe(data => {
            if (data.poruka == "Vec postoji!") {
              this.korisnikService.proveriKorisnickoImeILozinku(this.username, this.oldPassword).subscribe(data => {
                if (data.poruka == "Lozinke se poklapaju!") {
                  // provera lozinke
                  if (this.newPassword.length < 6 || this.newPassword.length > 12) {
                    this.message = "Duzina lozinke mora biti izmedju 6 i 12 karaktera!"
                  }
                  else {
                    var sadrziVelikoSlovo = /[A-Z]/.test(this.newPassword);
                    if (!sadrziVelikoSlovo) {
                      this.message = "Lozinka mora da sadrzi barem jedno veliko slovo!"
                    }
                    else {
                      var sadrziMaloSlovo = /[a-z]/.test(this.newPassword);
                      if (!sadrziMaloSlovo) {
                        this.message = "Lozinka mora da sadrzi barem jedno malo slovo!"
                      }
                      else {
                        var sadrziBroj = /\d/.test(this.newPassword);
                        if (!sadrziBroj) {
                          this.message = "Lozinka mora da sadrzi barem jedan broj!"
                        }
                        else {
                          var pocinjeSaSlovom = /^[A-Za-z]/.test(this.newPassword);
                          if (!pocinjeSaSlovom) {
                            this.message = "Lozinka mora pocinjati slovom!"
                          }
                          else {
                            var nemaViseOdTriUzastopna = /^(?!.*(.)\1{3,}).+$/.test(this.newPassword);
                            if (!nemaViseOdTriUzastopna) {
                              this.message = "Lozinka ne sme sadržati više od tri ista uzastopna karaktera."
                            } 
                            else {
                              this.korisnikService.promeniLozinkuKorisniku(this.username, this.newPassword).subscribe(data => {
                                this.message = data.poruka
                                if (this.message == "Uspesna promena lozinke!") {
                                  this.router.navigate(["/login"])
                                }
                              })
                            }
                          }
                        }
                      }
                    }
                  }
                }
                else {
                  this.message = "Stara lozinka korisnika nije tacna!"
                }
              })                  
            }
            else {
              this.message = "Ne postoji korisnik sa ovim korisnickim imenom!"
            }
          })
        }
      }
    }
  }
}
