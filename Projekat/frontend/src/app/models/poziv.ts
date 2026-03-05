import { Konferencija } from "./konferencija"

export class Poziv {
  recenzent_mejl = ''
  konferencija: Konferencija|null = null
  oblasti_ocene: { oblast: string, ocena: number }[] = []
}
