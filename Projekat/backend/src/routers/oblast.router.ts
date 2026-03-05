import express from "express";
import { OblastController } from "../controllers/oblast.controller";

const oblastRouter = express.Router();

oblastRouter
  .route("/dodajNovuOblast")
  .post((req, res) => new OblastController().dodajNovuOblast(req, res));

oblastRouter
  .route("/dohvatiSveOblasti")
  .get((req, res) => new OblastController().dohvatiSveOblasti(req, res));

export default oblastRouter;