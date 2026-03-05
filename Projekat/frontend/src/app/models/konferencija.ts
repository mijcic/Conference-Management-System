export class Konferencija {
  id = 0
  naziv = ''
  mesto = ''
  vreme_odrzavanja_od: Date | null = null
  vreme_odrzavanja_do: Date | null = null
  pocetak_prijave: Date | null = null
  zavrsetak_prijave: Date | null = null
  oblast = ''
  ogranicenje_broj_radova = 0
  recenzenti = ''
}
