"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const rad_1 = __importDefault(require("../models/rad"));
const korisnik_1 = __importDefault(require("../models/korisnik"));
const Schema = mongoose_1.default.Schema;
let Recenzija = new Schema({
    id: {
        type: Number
    },
    recenzent_mejl: {
        type: String,
    },
    rad: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: rad_1.default,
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
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: korisnik_1.default,
        required: true
    }
});
exports.default = mongoose_1.default.model("RecenzijaModel", Recenzija, "recenzije");
