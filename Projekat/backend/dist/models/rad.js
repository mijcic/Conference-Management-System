"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const korisnik_1 = __importDefault(require("../models/korisnik"));
const konferencija_1 = __importDefault(require("../models/konferencija"));
const Schema = mongoose_1.default.Schema;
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
            ime: { type: String },
            datum: { type: Date },
        }],
    autor_koji_salje: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: korisnik_1.default,
        required: true
    },
    datum_slanja: {
        type: Date,
    },
    konferencija: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: konferencija_1.default,
        required: true
    },
    status: {
        type: String,
    }
});
exports.default = mongoose_1.default.model("RadModel", Rad, "radovi");
