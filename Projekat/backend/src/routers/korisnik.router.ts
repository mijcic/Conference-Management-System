import express from "express";
import { KorisnikController } from "../controllers/korisnik.controller";
import multer from "multer";
import path from "path";
const userRouter = express.Router();

userRouter
  .route("/proveriKorisnickoIme")
  .post((req, res) => new KorisnikController().proveriKorisnickoIme(req, res));

userRouter
  .route("/proveriEmailAdresu")
  .post((req, res) => new KorisnikController().proveriEmailAdresu(req, res));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/profilne_slike/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({
  storage,
  limits: { fileSize: 300 * 1024 },
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) return cb(null, true);
    else {
      (req as any).fileValidationError = "Dozvoljeni su samo JPG i PNG formati!";
      cb(null, false); 
    }
  }
});

userRouter
  .route("/register")
  .post(upload.single("profilna_slika"), (req, res) => new KorisnikController().register(req, res));

userRouter
  .route("/proveriKorisnickoImeILozinku")
  .post((req, res) => new KorisnikController().proveriKorisnickoImeILozinku(req, res));

userRouter
  .route("/promeniLozinkuKorisniku")
  .post((req, res) => new KorisnikController().promeniLozinkuKorisniku(req, res));

userRouter
  .route("/login")
  .post((req, res) => new KorisnikController().login(req, res));

userRouter
  .route("/zaboravljenaLozinka")
  .post((req, res) => new KorisnikController().zaboravljenaLozinka(req, res));

userRouter
  .route("/postaviNovuLozinku")
  .post((req, res) => new KorisnikController().postaviNovuLozinku(req, res));

userRouter
  .route("/dohvatiSveRecenzente")
  .get((req, res) => new KorisnikController().dohvatiSveRecenzente(req, res));

userRouter
  .route("/dohvatiKorisnikaSaMejlom")
  .post((req, res) => new KorisnikController().dohvatiKorisnikaSaMejlom(req, res));

export default userRouter;