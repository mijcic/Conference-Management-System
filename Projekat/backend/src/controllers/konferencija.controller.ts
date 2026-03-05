import * as express from "express";
import KonferencijaModel from "../models/konferencija";
import KorisnikModel from "../models/korisnik";
import PozivModel from "../models/poziv";
import nodemailer from "nodemailer";
import konferencija from "../models/konferencija";

export class KonferencijaController { 

    dodajNovuKonferenciju = (req: express.Request, res: express.Response) => {
        let naziv = req.body.naziv;
        let mesto = req.body.mesto;
        let vreme_odrzavanja_od = req.body.vreme_odrzavanja_od;
        let vreme_odrzavanja_do = req.body.vreme_odrzavanja_do;
        let pocetak_prijave = req.body.pocetak_prijave;
        let zavrsetak_prijave = req.body.zavrsetak_prijave;
        let oblast = req.body.oblast;
        let ogranicenje_broj_radova = req.body.ogranicenje_broj_radova;
        let recenzenti = req.body.recenzenti;

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "miaamarjanovicc@gmail.com",
                pass: "igif kqww ioqi mqyo",
            }
        });

        const link = `http://localhost:4200/register`;

        let oblastiNiz = oblast.split(',').map((o: string) => o.trim()).filter((o: any) => o);

        KonferencijaModel.findOne({ mesto: mesto, 
            $or: [
                { vreme_odrzavanja_od: { $lte: new Date(vreme_odrzavanja_do) }, 
                vreme_odrzavanja_do: { $gte: new Date(vreme_odrzavanja_od) } }
            ] 
        }).then(async (data) => {
            if (data != null) {
                res.json({poruka: "Vec postoji konferencija na ovom mestu u tom vremenskom periodu!"});
            }
            else {
                let last = await KonferencijaModel.findOne().sort({ id: -1 }).exec();
                let newId = last ? last.id + 1 : 1;

                new KonferencijaModel({ id: newId, naziv: naziv, mesto: mesto, vreme_odrzavanja_od: vreme_odrzavanja_od, vreme_odrzavanja_do: vreme_odrzavanja_do, 
                    pocetak_prijave: pocetak_prijave, zavrsetak_prijave: zavrsetak_prijave, oblast: oblast, ogranicenje_broj_radova: ogranicenje_broj_radova, recenzenti: recenzenti
                }).save().then(async data1 => {
                    if (data1) {
                        let mejlovi = recenzenti.split(',').map((m: string) => m.trim()).filter((m: string) => m);

                        for (let mejl of mejlovi) {
                            let korisnik = await KorisnikModel.findOne({ mejl });
                            if (!korisnik) {
                                transporter.sendMail({
                                    from: 'Konferencijski sistem <miaamarjanovicc@gmail.com>',
                                    to: mejl,
                                    subject: `Poziv za recenziranje konferencije "${naziv}"`,
                                    html: `<p>Poštovani,</p>
                                            <p>Pozivamo Vas da učestvujete kao recenzent na konferenciji <b>${naziv}</b>.</p>
                                            <p>Molimo Vas da se registrujete preko linka <a href="${link}">${link}</a> kako biste mogli da ocenjujete radove.</p>`
                                    }, (err, info) => {
                                        if (err) console.log('Greška pri slanju emaila:', err);
                                        else console.log('Email poslat:', info.response);
                                    }
                                );
                            }

                            await new PozivModel({ recenzent_mejl: mejl, konferencija: data1,
                            oblasti_ocene: oblastiNiz.map((o: string) => ({ oblast: o, ocena: 0 })) }).save().then().
                            catch(err=>{
                                console.log(err)
                                res.json(err)
                            })
                        }
                        res.json({poruka: "Nova konferencija je uspesno dodata i pozivnice su poslati neregistrovanim recenzentima!"})
                    }
                    else {
                        res.json({poruka: "Neuspesno dodavanje nove konferencije!"})
                    }
                }).catch(err=>{
                    console.log(err)
                    res.json(err)
                })
            }
        })
        .catch((err) => console.log(err));
    };

    dohvatiSveKonferencijeOtvoreneZaPredaju = (req: express.Request, res: express.Response) => { 
        let danas = new Date();

        KonferencijaModel.find({ pocetak_prijave: { $lte: danas }, zavrsetak_prijave: { $gte: danas } }).then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    }

    dohvatiSveKonferencije = (req: express.Request, res: express.Response) => { 
        KonferencijaModel.find().then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    }

    dohvatiPoziveZaRecenzenta = (req: express.Request, res: express.Response) => { 
        let recenzent_mejl = req.body.recenzent_mejl;

        PozivModel.find({ recenzent_mejl: recenzent_mejl }).populate('konferencija').then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    }

    sacuvajOceneZaPoziv = (req: express.Request, res: express.Response) => { 
        let recenzent_mejl = req.body.recenzent_mejl;
        let konferencija = req.body.konferencija;
        let oblasti_ocene = req.body.oblasti_ocene;

        PozivModel.findOneAndUpdate({ recenzent_mejl: recenzent_mejl, konferencija: konferencija }, { oblasti_ocene: oblasti_ocene }).then(async data => {
            if (data) {
                res.json({ poruka: 'Ocene kompetentnosti su unete uspesno!' });
            } 
            else res.json({ poruka: 'Ocene kompetentnosti su unete bezuspesno!' });
        }).catch((err) => console.log(err));
    }

    dohvatiPozivZaRecenzentaIKonferenciju = (req: express.Request, res: express.Response) => { 
        let recenzent_mejl = req.body.recenzent_mejl;
        let konferencija = req.body.konferencija;

        PozivModel.findOne({ recenzent_mejl: recenzent_mejl, konferencija: konferencija }).then(data => {
            res.json(data)
        }).catch((err) => console.log(err));
    }
}