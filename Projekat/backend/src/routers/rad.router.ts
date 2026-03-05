import express from "express";
import { RadController } from "../controllers/rad.controller";
import multer from "multer";
import path from "path";

const radRouter = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/radovi/"),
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

radRouter
  .route("/dodajRad")
  .post(upload.single("fajl"), (req, res) => new RadController().dodajRad(req, res));

radRouter
  .route("/dohvatiRadKorisnikaZaKonferenciju")
  .post((req, res) => new RadController().dohvatiRadKorisnikaZaKonferenciju(req, res));

radRouter
  .route("/izmeniRad")
  .post(upload.single("fajl"), (req, res) => new RadController().izmeniRad(req, res));

radRouter
  .route("/obrisiRad")
  .post((req, res) => new RadController().obrisiRad(req, res));

radRouter
  .route("/predajRad")
  .post((req, res) => new RadController().predajRad(req, res));

radRouter
  .route("/dohvatiSveRadoveZaKonferenciju")
  .post((req, res) => new RadController().dohvatiSveRadoveZaKonferenciju(req, res));

radRouter
  .route("/prihvatiRad")
  .post((req, res) => new RadController().prihvatiRad(req, res));

radRouter
  .route("/odbijRad")
  .post((req, res) => new RadController().odbijRad(req, res));

radRouter
  .route("/dohvatiSveRadove")
  .get((req, res) => new RadController().dohvatiSveRadove(req, res));

export default radRouter;