import mongoose from "mongoose";

const Schema = mongoose.Schema;

let Konferencija = new Schema({
  id: {
    type: Number
  },
  naziv: {
    type: String,
  },
  mesto: {
    type: String,
  },
  vreme_odrzavanja_od: {
    type: Date,
  },
  vreme_odrzavanja_do: {
    type: Date,
  },
  pocetak_prijave: {
    type: Date,
  },
  zavrsetak_prijave: {
    type: Date,
  },
  oblast: {
    type: String,
  },
  ogranicenje_broj_radova: {
    type: Number,
  },
  recenzenti: {
    type: String,
  }
});

export default mongoose.model("KonferencijaModel", Konferencija, "konferencije");