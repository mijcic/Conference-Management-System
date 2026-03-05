"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const konferencija_1 = __importDefault(require("../models/konferencija"));
const Schema = mongoose_1.default.Schema;
let Poziv = new Schema({
    recenzent_mejl: {
        type: String,
    },
    konferencija: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: konferencija_1.default,
        required: true
    },
    oblasti_ocene: [{
            oblast: { type: String },
            ocena: { type: Number },
        }]
});
exports.default = mongoose_1.default.model("PozivModel", Poziv, "pozivi");
