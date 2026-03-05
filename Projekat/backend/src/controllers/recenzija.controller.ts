import * as express from "express";
import RecenzijaModel from "../models/recenzija";
import RadModel from "../models/rad";

export class RecenzijaController { 
    dohvatiRecenzijuZaRecenzentaIKonferenciju = async (req: express.Request, res: express.Response) => {
        try {
            let recenzent_mejl = req.body.recenzent_mejl;
            let konferencija = req.body.konferencija;

            let radovi = await RadModel.find({ konferencija: konferencija })

            let brojRecenzija = await RecenzijaModel.countDocuments({ recenzent_mejl: recenzent_mejl, rad: { $in: radovi }, status: "poslat na recenziju" })
            res.json({ brojRecenzija });
        }
        catch (err) {
            console.error(err);
        }
    };

    posaljiNaRecenziju = async (req: express.Request, res: express.Response) => {
        let recenzent_mejl = req.body.recenzent_mejl;
        let rad = req.body.rad;
        let rok = req.body.rok;
        let koordinator = req.body.koordinator;

        let recenzija = await RecenzijaModel.findOne({ recenzent_mejl: recenzent_mejl, rad: rad, status: "poslat na recenziju" })
    
        if (recenzija) {
            res.json({poruka: "Rad je recenzentu " + recenzent_mejl + " vec poslat na recenziju!"})
        }
        else {
            let last = await RecenzijaModel.findOne().sort({ id: -1 }).exec();
            let newId = last ? last.id + 1 : 1;

            new RecenzijaModel({ id: newId, recenzent_mejl: recenzent_mejl, rad: rad, ocena: 0, komentar: "", rok: rok, 
            status: "poslat na recenziju", koordinator: koordinator }).save().then(data => {
                if (data) {
                    res.json({poruka: "Rad je uspesno poslat na recenziju!"})
                }
                else {
                    res.json({poruka: "Doslo je do greske prilikom slanja rada na recenziju!"})
                }
            }).catch(err=>{
                console.log(err)
                res.json(err)
            })
        }
    };

    dohvatiSveRecenzijeZaRecenzenta = (req: express.Request, res: express.Response) => {
        let recenzent_mejl = req.body.recenzent_mejl;

        RecenzijaModel.find({ recenzent_mejl: recenzent_mejl, status: "poslat na recenziju" }).populate({
            path: "rad",
            populate: { path: "konferencija" }
        }).sort({ rok: 1 }).then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    posaljiPdfRecenziju = async (req: express.Request, res: express.Response) => {
        if ((req as any).fileValidationError) {
            res.json({ poruka: (req as any).fileValidationError });
            return;
        }

        let id = Number(req.body.id);
        let recenzent_mejl = req.body.recenzent_mejl;
        let ocene = req.body.ocene ? JSON.parse(req.body.ocene) : {};
        let preporuke = req.body.preporuke ? JSON.parse(req.body.preporuke) : {};
        let komentari = req.body.komentari ? JSON.parse(req.body.komentari) : {};

        let recenzija = await RecenzijaModel.findOne({ id: id, recenzent_mejl: recenzent_mejl })

        if (!recenzija) {
            res.json({poruka: "Ne postoji recenzija sa ovim id-jem!"})
            return
        }

        RecenzijaModel.findOneAndUpdate({ id: id, recenzent_mejl: recenzent_mejl }, { status: "poslato koordinatoru",
        ocene: ocene, preporuke: preporuke, komentari: komentari }).then(data => {
            res.json({poruka: "Recenzija uspesno poslata koordinatoru!"})
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    dohvatiSveRecenzijeZaRad = (req: express.Request, res: express.Response) => {
        let rad = req.body.rad;

        RecenzijaModel.find({ rad: rad }).populate("rad")
        .sort({ rok: 1 }).then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };
}