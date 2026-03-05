import * as express from "express";
import OblastModel from "../models/oblast";

export class OblastController { 

    dodajNovuOblast = (req: express.Request, res: express.Response) => {
        let naziv = req.body.naziv;

        OblastModel.findOne({ naziv: naziv }).then((oblast) => {
            if (oblast != null) {
                res.json({poruka: "Oblast vec postoji!"});
            }
            else {
                new OblastModel({ naziv: naziv }).save().then(data => {
                    if (data) {
                        res.json({poruka: "Nova oblast je uspesno dodata!"})
                    }
                    else {
                        res.json({poruka: "Neuspesno dodavanje nove oblasti!"})
                    }
                }).catch(err=>{
                    console.log(err)
                    res.json(err)
                })
            }
        })
        .catch((err) => console.log(err));
    };

    dohvatiSveOblasti = (req: express.Request, res: express.Response) => {
        OblastModel.find().then(data => {
          res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };
}