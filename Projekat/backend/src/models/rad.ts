import mongoose from "mongoose";
import KorisnikModel from "../models/korisnik";
import KonferencijaModel from "../models/konferencija";

const Schema = mongoose.Schema;

let Rad = new Schema({
  id: {
    type: Number
  },
  naslov: {
    type: String,
  },
  kljucne_reci: {
    type: String,
  },
  oblast: {
    type: String,
  },
  apstrakt: {
    type: String,
  },
  svi_autori: {
    type: String,
  },
  autori_za_korespodenciju: {
    type: String,
  },
  fajl: {
    type: String,
  },
  istorija_fajlova: [{
    ime: { type: String},
    datum: { type: Date},
  }],
  autor_koji_salje: {
    type: mongoose.Schema.Types.ObjectId,
    ref: KorisnikModel,  
    required: true
  },
  datum_slanja: {
    type: Date,
  },
  konferencija: {
    type: mongoose.Schema.Types.ObjectId,
    ref: KonferencijaModel,  
    required: true
  },
  status: {
    type: String,
  }
});

export default mongoose.model("RadModel", Rad, "radovi");