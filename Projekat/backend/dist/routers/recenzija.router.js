"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const recenzija_controller_1 = require("../controllers/recenzija.controller");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const recenzijaRouter = express_1.default.Router();
recenzijaRouter
    .route("/dohvatiRecenzijuZaRecenzentaIKonferenciju")
    .post((req, res) => new recenzija_controller_1.RecenzijaController().dohvatiRecenzijuZaRecenzentaIKonferenciju(req, res));
recenzijaRouter
    .route("/posaljiNaRecenziju")
    .post((req, res) => new recenzija_controller_1.RecenzijaController().posaljiNaRecenziju(req, res));
recenzijaRouter
    .route("/dohvatiSveRecenzijeZaRecenzenta")
    .post((req, res) => new recenzija_controller_1.RecenzijaController().dohvatiSveRecenzijeZaRecenzenta(req, res));
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/recenzije/"),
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
recenzijaRouter
    .route("/posaljiPdfRecenziju")
    .post(upload.single("pdf"), (req, res) => new recenzija_controller_1.RecenzijaController().posaljiPdfRecenziju(req, res));
recenzijaRouter
    .route("/dohvatiSveRecenzijeZaRad")
    .post((req, res) => new recenzija_controller_1.RecenzijaController().dohvatiSveRecenzijeZaRad(req, res));
exports.default = recenzijaRouter;
