import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { KorisnikService } from '../services/korisnik.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private router = inject(Router)
  private korisnikService = inject(KorisnikService)

  username = ""
  password = ""
  message = ""

  login() {
    if (this.username != "" && this.password != "") {
      this.korisnikService.login(this.username, this.password).subscribe(korisnik => {
        if (korisnik != null) {
          if ('tip' in korisnik) {
            this.message = "";
            localStorage.setItem('ulogovan', JSON.stringify(korisnik));
            if (korisnik.tip == 'koordinator') {
              this.router.navigate(['koordinator']);
            }
            else {
              this.router.navigate(['registeredUser']);
            }
          }
          else {
            this.message = korisnik.poruka
          }
        }
        else {
          this.message = "Korisnik sa ovim kredencijalima ne postoji!"
        }
      })
    }
    else {
      this.message = "Niste uneli sve potrebne podatke za prijavljivanje!"
    }
  }
}
