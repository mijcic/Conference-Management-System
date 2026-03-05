"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
let Korisnik = new Schema({
    korisnicko_ime: {
        type: String,
    },
    lozinka: {
        type: String,
    },
    tip: {
        type: String,
    },
    ime: {
        type: String,
    },
    prezime: {
        type: String,
    },
    kontakt_telefon: {
        type: String,
    },
    mejl: {
        type: String,
    },
    organizacija: {
        type: String,
    },
    datum_rodjenja: {
        type: Date,
    },
    profilna_slika: {
        type: String,
    }
});
exports.default = mongoose_1.default.model("KorisnikModel", Korisnik, "korisnici");
