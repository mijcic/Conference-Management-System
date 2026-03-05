"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const korisnik_controller_1 = require("../controllers/korisnik.controller");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const userRouter = express_1.default.Router();
userRouter
    .route("/proveriKorisnickoIme")
    .post((req, res) => new korisnik_controller_1.KorisnikController().proveriKorisnickoIme(req, res));
userRouter
    .route("/proveriEmailAdresu")
    .post((req, res) => new korisnik_controller_1.KorisnikController().proveriEmailAdresu(req, res));
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/profilne_slike/"),
    filename: (req, file, cb) => cb(null, Date.now() + path_1.default.extname(file.originalname))
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 300 * 1024 },
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png/;
        const extname = filetypes.test(path_1.default.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        if (mimetype && extname)
            return cb(null, true);
        else {
            req.fileValidationError = "Dozvoljeni su samo JPG i PNG formati!";
            cb(null, false);
        }
    }
});
userRouter
    .route("/register")
    .post(upload.single("profilna_slika"), (req, res) => new korisnik_controller_1.KorisnikController().register(req, res));
userRouter
    .route("/proveriKorisnickoImeILozinku")
    .post((req, res) => new korisnik_controller_1.KorisnikController().proveriKorisnickoImeILozinku(req, res));
userRouter
    .route("/promeniLozinkuKorisniku")
    .post((req, res) => new korisnik_controller_1.KorisnikController().promeniLozinkuKorisniku(req, res));
userRouter
    .route("/login")
    .post((req, res) => new korisnik_controller_1.KorisnikController().login(req, res));
userRouter
    .route("/zaboravljenaLozinka")
    .post((req, res) => new korisnik_controller_1.KorisnikController().zaboravljenaLozinka(req, res));
userRouter
    .route("/postaviNovuLozinku")
    .post((req, res) => new korisnik_controller_1.KorisnikController().postaviNovuLozinku(req, res));
userRouter
    .route("/dohvatiSveRecenzente")
    .get((req, res) => new korisnik_controller_1.KorisnikController().dohvatiSveRecenzente(req, res));
userRouter
    .route("/dohvatiKorisnikaSaMejlom")
    .post((req, res) => new korisnik_controller_1.KorisnikController().dohvatiKorisnikaSaMejlom(req, res));
exports.default = userRouter;
