import { Konferencija } from "./konferencija"
import { Korisnik } from "./korisnik"

export class Rad {
  id = 0
  naslov = ''
  kljucne_reci = ''
  oblast = ''
  apstrakt = ''
  svi_autori = ''
  autori_za_korespodenciju = ''
  fajl: File | null = null
  istorija_fajlova: { ime: string, datum: Date }[] = []
  autor_koji_salje: Korisnik = new Korisnik()
  datum_slanja: Date | null = null
  konferencija: Konferencija = new Konferencija
  status = ''
}
