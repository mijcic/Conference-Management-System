"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const konferencija_controller_1 = require("../controllers/konferencija.controller");
const konferencijaRouter = express_1.default.Router();
konferencijaRouter
    .route("/dodajNovuKonferenciju")
    .post((req, res) => new konferencija_controller_1.KonferencijaController().dodajNovuKonferenciju(req, res));
konferencijaRouter
    .route("/dohvatiSveKonferencijeOtvoreneZaPredaju")
    .get((req, res) => new konferencija_controller_1.KonferencijaController().dohvatiSveKonferencijeOtvoreneZaPredaju(req, res));
konferencijaRouter
    .route("/dohvatiSveKonferencije")
    .get((req, res) => new konferencija_controller_1.KonferencijaController().dohvatiSveKonferencije(req, res));
konferencijaRouter
    .route("/dohvatiPoziveZaRecenzenta")
    .post((req, res) => new konferencija_controller_1.KonferencijaController().dohvatiPoziveZaRecenzenta(req, res));
konferencijaRouter
    .route("/sacuvajOceneZaPoziv")
    .post((req, res) => new konferencija_controller_1.KonferencijaController().sacuvajOceneZaPoziv(req, res));
konferencijaRouter
    .route("/dohvatiPozivZaRecenzentaIKonferenciju")
    .post((req, res) => new konferencija_controller_1.KonferencijaController().dohvatiPozivZaRecenzentaIKonferenciju(req, res));
exports.default = konferencijaRouter;
