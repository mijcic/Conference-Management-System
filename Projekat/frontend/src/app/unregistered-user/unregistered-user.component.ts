import { Component, inject } from '@angular/core';
import { KonferencijaService } from '../services/konferencija.service';
import { Konferencija } from '../models/konferencija';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rad } from '../models/rad';
import { RadService } from '../services/rad.service';

@Component({
  selector: 'app-unregistered-user',
  standalone: true,
  imports: [DatePipe, FormsModule, CommonModule, FormsModule],
  templateUrl: './unregistered-user.component.html',
  styleUrls: ['./unregistered-user.component.css']
})
export class UnregisteredUserComponent {
  private konferencijaService = inject(KonferencijaService)
  private radService = inject(RadService)

  sveKonferencije: Konferencija[] = []
  sviRadovi: Rad[] = []

  filter = { naslov: '', oblast: '', autor: '' };
  selectedView: 'konferencije' | 'radovi' = 'konferencije';

  ngOnInit() {
    this.konferencijaService.dohvatiSveKonferencije().subscribe(data => {
      this.sveKonferencije = data
      console.log(this.sveKonferencije)
    })

    this.radService.dohvatiSveRadove().subscribe(data => {
      this.sviRadovi = data
    })
  }

  pretraziRadove(event: Event): void {
    event.preventDefault();

    const naslov = this.filter.naslov.toLowerCase(), oblast = this.filter.oblast.toLowerCase(), autor = this.filter.autor.toLowerCase();

    this.sviRadovi = this.sviRadovi.filter(rad =>
      (naslov ? rad.naslov.toLowerCase().includes(naslov) : true) && (oblast ? rad.oblast.toLowerCase().includes(oblast) : true) &&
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
