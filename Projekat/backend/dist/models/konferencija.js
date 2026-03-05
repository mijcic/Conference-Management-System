"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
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
exports.default = mongoose_1.default.model("KonferencijaModel", Konferencija, "konferencije");
