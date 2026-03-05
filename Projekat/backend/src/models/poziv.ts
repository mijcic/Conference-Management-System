import mongoose from "mongoose";
import KonferencijaModel from "../models/konferencija";

const Schema = mongoose.Schema;

let Poziv = new Schema({
  recenzent_mejl: {
    type: String,
  },
  konferencija: {
    type: mongoose.Schema.Types.ObjectId,
    ref: KonferencijaModel,  
    required: true
  },
  oblasti_ocene: [{
    oblast: { type: String },
    ocena: { type: Number },
  }]
});

export default mongoose.model("PozivModel", Poziv, "pozivi");