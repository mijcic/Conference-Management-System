"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OblastController = void 0;
const oblast_1 = __importDefault(require("../models/oblast"));
class OblastController {
    constructor() {
        this.dodajNovuOblast = (req, res) => {
            let naziv = req.body.naziv;
            oblast_1.default.findOne({ naziv: naziv }).then((oblast) => {
                if (oblast != null) {
                    res.json({ poruka: "Oblast vec postoji!" });
                }
                else {
                    new oblast_1.default({ naziv: naziv }).save().then(data => {
                        if (data) {
                            res.json({ poruka: "Nova oblast je uspesno dodata!" });
                        }
                        else {
                            res.json({ poruka: "Neuspesno dodavanje nove oblasti!" });
                        }
                    }).catch(err => {
                        console.log(err);
                        res.json(err);
                    });
                }
            })
                .catch((err) => console.log(err));
        };
        this.dohvatiSveOblasti = (req, res) => {
            oblast_1.default.find().then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
    }
}
exports.OblastController = OblastController;
