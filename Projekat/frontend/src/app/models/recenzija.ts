import { Korisnik } from "./korisnik"
import { Rad } from "./rad"

export class Recenzija {
  id = 0
  recenzent_mejl = ''
  rad: Rad|null = null
  rok: Date|null = null
  status = ""
  koordinator: Korisnik | null = null
  ocene = { 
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
  }
  preporuke = { 
    bezIzmena: false,
    tehnickeIzmene: false,
    naucnoStrucneIzmene: false,
    sustinskeIzmene: false,
    odbijaSe: false
  }
  komentari = {
    primedbeTehnickePrirode: '',
    strucnePrimedbe: '',
    sustinskePrimedbe: '',
    opstiKomentar: ''
  } 
}
