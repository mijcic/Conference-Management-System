"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const oblast_controller_1 = require("../controllers/oblast.controller");
const oblastRouter = express_1.default.Router();
oblastRouter
    .route("/dodajNovuOblast")
    .post((req, res) => new oblast_controller_1.OblastController().dodajNovuOblast(req, res));
oblastRouter
    .route("/dohvatiSveOblasti")
    .get((req, res) => new oblast_controller_1.OblastController().dohvatiSveOblasti(req, res));
exports.default = oblastRouter;
