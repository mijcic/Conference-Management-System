import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { KorisnikService } from '../services/korisnik.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent {
  private route = inject(ActivatedRoute)
  private korisnikService = inject(KorisnikService)
  private router = inject(Router)

  newPassword = ""
  againNewPassword = ""
  token = ""
  message = ""

  ngOnInit() {
    this.token = this.route.snapshot.paramMap.get('token')!
  }

  promeniLozinku() {
    if (this.newPassword != "" && this.againNewPassword != "") {
      if (this.newPassword != this.againNewPassword) {
        this.message = "Nove lozinke se ne poklapaju — unesite istu lozinku još jednom!"
      }
      else {
        if (this.newPassword.length < 6 || this.newPassword.length > 12) {
          this.message = "Duzina nove lozinke mora biti izmedju 6 i 12 karaktera!"
        }
        else {
          var sadrziVelikoSlovo = /[A-Z]/.test(this.newPassword);
          if (!sadrziVelikoSlovo) {
            this.message = "Nova lozinka mora da sadrzi barem jedno veliko slovo!"
          }
          else {
            var sadrziMaloSlovo = /[a-z]/.test(this.newPassword);
            if (!sadrziMaloSlovo) {
              this.message = "Nova lozinka mora da sadrzi barem jedno malo slovo!"
            }
            else {
              var sadrziBroj = /\d/.test(this.newPassword);
              if (!sadrziBroj) {
                this.message = "Nova lozinka mora da sadrzi barem jedan broj!"
              }
              else {
                var pocinjeSaSlovom = /^[A-Za-z]/.test(this.newPassword);
                if (!pocinjeSaSlovom) {
                  this.message = "Nova lozinka mora pocinjati slovom!"
                }
                else {
                  var nemaViseOdTriUzastopna = /^(?!.*(.)\1{3,}).+$/.test(this.newPassword);
                  if (!nemaViseOdTriUzastopna) {
                    this.message = "Nova lozinka ne sme sadržati više od tri ista uzastopna karaktera."
                  } 
                  else {
                    if (this.token) {
                      this.korisnikService.postaviNovuLozinku(this.token, this.newPassword).subscribe(data => {
                        this.message = data.poruka
                        if (this.message == "Uspesna promena lozinke!") {
                          this.router.navigate(["/login"])
                        }
                      })
                    }
                    else {
                      this.message = "Doslo je do greske prilikom promene lozinke!"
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
      this.message = "Niste uneli sva polja!"
    }
  }
}
