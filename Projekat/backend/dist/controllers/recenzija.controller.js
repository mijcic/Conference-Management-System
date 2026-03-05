"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecenzijaController = void 0;
const recenzija_1 = __importDefault(require("../models/recenzija"));
const rad_1 = __importDefault(require("../models/rad"));
class RecenzijaController {
    constructor() {
        this.dohvatiRecenzijuZaRecenzentaIKonferenciju = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                let recenzent_mejl = req.body.recenzent_mejl;
                let konferencija = req.body.konferencija;
                let radovi = yield rad_1.default.find({ konferencija: konferencija });
                let brojRecenzija = yield recenzija_1.default.countDocuments({ recenzent_mejl: recenzent_mejl, rad: { $in: radovi }, status: "poslat na recenziju" });
                res.json({ brojRecenzija });
            }
            catch (err) {
                console.error(err);
            }
        });
        this.posaljiNaRecenziju = (req, res) => __awaiter(this, void 0, void 0, function* () {
            let recenzent_mejl = req.body.recenzent_mejl;
            let rad = req.body.rad;
            let rok = req.body.rok;
            let koordinator = req.body.koordinator;
            let recenzija = yield recenzija_1.default.findOne({ recenzent_mejl: recenzent_mejl, rad: rad, status: "poslat na recenziju" });
            if (recenzija) {
                res.json({ poruka: "Rad je recenzentu " + recenzent_mejl + " vec poslat na recenziju!" });
            }
            else {
                let last = yield recenzija_1.default.findOne().sort({ id: -1 }).exec();
                let newId = last ? last.id + 1 : 1;
                new recenzija_1.default({ id: newId, recenzent_mejl: recenzent_mejl, rad: rad, ocena: 0, komentar: "", rok: rok,
                    status: "poslat na recenziju", koordinator: koordinator }).save().then(data => {
                    if (data) {
                        res.json({ poruka: "Rad je uspesno poslat na recenziju!" });
                    }
                    else {
                        res.json({ poruka: "Doslo je do greske prilikom slanja rada na recenziju!" });
                    }
                }).catch(err => {
                    console.log(err);
                    res.json(err);
                });
            }
        });
        this.dohvatiSveRecenzijeZaRecenzenta = (req, res) => {
            let recenzent_mejl = req.body.recenzent_mejl;
            recenzija_1.default.find({ recenzent_mejl: recenzent_mejl, status: "poslat na recenziju" }).populate({
                path: "rad",
                populate: { path: "konferencija" }
            }).sort({ rok: 1 }).then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.posaljiPdfRecenziju = (req, res) => __awaiter(this, void 0, void 0, function* () {
            if (req.fileValidationError) {
                res.json({ poruka: req.fileValidationError });
                return;
            }
            let id = Number(req.body.id);
            let recenzent_mejl = req.body.recenzent_mejl;
            let ocene = req.body.ocene ? JSON.parse(req.body.ocene) : {};
            let preporuke = req.body.preporuke ? JSON.parse(req.body.preporuke) : {};
            let komentari = req.body.komentari ? JSON.parse(req.body.komentari) : {};
            let recenzija = yield recenzija_1.default.findOne({ id: id, recenzent_mejl: recenzent_mejl });
            if (!recenzija) {
                res.json({ poruka: "Ne postoji recenzija sa ovim id-jem!" });
                return;
            }
            recenzija_1.default.findOneAndUpdate({ id: id, recenzent_mejl: recenzent_mejl }, { status: "poslato koordinatoru",
                ocene: ocene, preporuke: preporuke, komentari: komentari }).then(data => {
                res.json({ poruka: "Recenzija uspesno poslata koordinatoru!" });
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        });
        this.dohvatiSveRecenzijeZaRad = (req, res) => {
            let rad = req.body.rad;
            recenzija_1.default.find({ rad: rad }).populate("rad")
                .sort({ rok: 1 }).then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
    }
}
exports.RecenzijaController = RecenzijaController;
