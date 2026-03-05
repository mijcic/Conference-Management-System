import mongoose from "mongoose";
import RadModel from "../models/rad";
import KorisnikModel from "../models/korisnik";

const Schema = mongoose.Schema;

let Recenzija = new Schema({
  id: {
    type: Number
  },
  recenzent_mejl: {
    type: String,
  },
  rad: {
    type: mongoose.Schema.Types.ObjectId,
    ref: RadModel,  
    required: true
  },
  ocene: { 
    relevantnost: { type: Number, default: 0 },
    originalnost: { type: Number, default: 0 },
    primenljivost: { type: Number, default: 0 },
    doprinos: { type: Number, default: 0 },
    vecPublikovao: { type: Number, default: 0 },
    konciznost: { type: Number, default: 0 },
    formatiranje: { type: Number, default: 0 },
    reference: { type: Number, default: 0 },
    naslovOdgovara: { type: Number, default: 0 },
    opstaOcena: { type: Number, default: 0 },
    ukupnaOcena: { type: Number, default: 0 },
  },
  preporuke: { 
    bezIzmena: { type: Boolean, default: false },
    tehnickeIzmene: { type: Boolean, default: false },
    naucnoStrucneIzmene: { type: Boolean, default: false },
    sustinskeIzmene: { type: Boolean, default: false },
    odbijaSe: { type: Boolean, default: false },
  },
  komentari: { 
    primedbeTehnickePrirode: { type: String, default: '' },
    strucnePrimedbe: { type: String, default: '' },
    sustinskePrimedbe: { type: String, default: '' },
    opstiKomentar: { type: String, default: '' }
  },
  rok: {
    type: Date
  },
  status: {
    type: String,
  },
  koordinator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: KorisnikModel,  
    required: true
  }
});

export default mongoose.model("RecenzijaModel", Recenzija, "recenzije");