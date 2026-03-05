import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KorisnikService } from '../services/korisnik.service';

@Component({
  selector: 'app-forgotten-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './forgotten-password.component.html',
  styleUrl: './forgotten-password.component.css'
})
export class ForgottenPasswordComponent {
  private korisnikService = inject(KorisnikService)

  email = ""
  message = ""

  postaviNovuLozinku() {
    if (this.email != "") {
      this.korisnikService.proveriEmailAdresu(this.email).subscribe(data => {
        if (data.poruka == "Vec postoji!") {
          this.korisnikService.zaboravljenaLozinka(this.email).subscribe(data1 => {
            this.message = data1.poruka
          })
        }
        else {
          this.message = "Korisnik sa ovom e-mail adresom ne postoji!"
        }
      })
    }
    else {
      this.message = "Niste uneli e-mail za reset lozinke!"
    }
  }
}
