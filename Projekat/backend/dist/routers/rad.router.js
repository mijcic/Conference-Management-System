"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const rad_controller_1 = require("../controllers/rad.controller");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const radRouter = express_1.default.Router();
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/radovi/"),
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const ext = path_1.default.extname(file.originalname);
        const safeName = file.originalname.replace(/\s+/g, "_").replace(ext, "");
        cb(null, `${safeName}_${timestamp}${ext}`);
    },
});
const upload = (0, multer_1.default)({
    storage,
    fileFilter: (req, file, cb) => {
        const isPdf = file.mimetype === "application/pdf";
        if (isPdf)
            cb(null, true);
        else
            cb(new Error("Dozvoljen je samo PDF fajl!"));
    },
});
radRouter
    .route("/dodajRad")
    .post(upload.single("fajl"), (req, res) => new rad_controller_1.RadController().dodajRad(req, res));
radRouter
    .route("/dohvatiRadKorisnikaZaKonferenciju")
    .post((req, res) => new rad_controller_1.RadController().dohvatiRadKorisnikaZaKonferenciju(req, res));
radRouter
    .route("/izmeniRad")
    .post(upload.single("fajl"), (req, res) => new rad_controller_1.RadController().izmeniRad(req, res));
radRouter
    .route("/obrisiRad")
    .post((req, res) => new rad_controller_1.RadController().obrisiRad(req, res));
radRouter
    .route("/predajRad")
    .post((req, res) => new rad_controller_1.RadController().predajRad(req, res));
radRouter
    .route("/dohvatiSveRadoveZaKonferenciju")
    .post((req, res) => new rad_controller_1.RadController().dohvatiSveRadoveZaKonferenciju(req, res));
radRouter
    .route("/prihvatiRad")
    .post((req, res) => new rad_controller_1.RadController().prihvatiRad(req, res));
radRouter
    .route("/odbijRad")
    .post((req, res) => new rad_controller_1.RadController().odbijRad(req, res));
radRouter
    .route("/dohvatiSveRadove")
    .get((req, res) => new rad_controller_1.RadController().dohvatiSveRadove(req, res));
exports.default = radRouter;
