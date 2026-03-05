import express from "express";
import { KonferencijaController } from "../controllers/konferencija.controller";

const konferencijaRouter = express.Router();

konferencijaRouter
  .route("/dodajNovuKonferenciju")
  .post((req, res) => new KonferencijaController().dodajNovuKonferenciju(req, res));

konferencijaRouter
  .route("/dohvatiSveKonferencijeOtvoreneZaPredaju")
  .get((req, res) => new KonferencijaController().dohvatiSveKonferencijeOtvoreneZaPredaju(req, res));

konferencijaRouter
  .route("/dohvatiSveKonferencije")
  .get((req, res) => new KonferencijaController().dohvatiSveKonferencije(req, res));

konferencijaRouter
  .route("/dohvatiPoziveZaRecenzenta")
  .post((req, res) => new KonferencijaController().dohvatiPoziveZaRecenzenta(req, res));

konferencijaRouter
  .route("/sacuvajOceneZaPoziv")
  .post((req, res) => new KonferencijaController().sacuvajOceneZaPoziv(req, res));

konferencijaRouter
  .route("/dohvatiPozivZaRecenzentaIKonferenciju")
  .post((req, res) => new KonferencijaController().dohvatiPozivZaRecenzentaIKonferenciju(req, res));

export default konferencijaRouter;