import express from "express";
import { RecenzijaController } from "../controllers/recenzija.controller";
import multer from "multer";
import path from "path";

const recenzijaRouter = express.Router();

recenzijaRouter
  .route("/dohvatiRecenzijuZaRecenzentaIKonferenciju")
  .post((req, res) => new RecenzijaController().dohvatiRecenzijuZaRecenzentaIKonferenciju(req, res));

recenzijaRouter
  .route("/posaljiNaRecenziju")
  .post((req, res) => new RecenzijaController().posaljiNaRecenziju(req, res));

recenzijaRouter
  .route("/dohvatiSveRecenzijeZaRecenzenta")
  .post((req, res) => new RecenzijaController().dohvatiSveRecenzijeZaRecenzenta(req, res));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/recenzije/"),
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const safeName = file.originalname.replace(/\s+/g, "_").replace(ext, "");
    cb(null, `${safeName}_${timestamp}${ext}`);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const isPdf = file.mimetype === "application/pdf";
    if (isPdf) cb(null, true);
    else cb(new Error("Dozvoljen je samo PDF fajl!"));
  },
});

recenzijaRouter
  .route("/posaljiPdfRecenziju")
  .post(upload.single("pdf"), (req, res) => new RecenzijaController().posaljiPdfRecenziju(req, res));

recenzijaRouter
  .route("/dohvatiSveRecenzijeZaRad")
  .post((req, res) => new RecenzijaController().dohvatiSveRecenzijeZaRad(req, res));

export default recenzijaRouter;