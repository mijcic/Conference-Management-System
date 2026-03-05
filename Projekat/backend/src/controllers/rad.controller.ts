import * as express from "express";
import RadModel from "../models/rad";
import KonferencijaModel from "../models/konferencija";

export class RadController {
    
    dodajRad = async (req: express.Request, res: express.Response) => {
        if ((req as any).fileValidationError) {
            res.json({ poruka: (req as any).fileValidationError });
            return;
        }

        let naslov = req.body.naslov;
        let kljucne_reci = req.body.kljucne_reci;
        let oblast = req.body.oblast;
        let apstrakt = req.body.apstrakt;
        let svi_autori = req.body.svi_autori;
        let autori_za_korespodenciju = req.body.autori_za_korespodenciju;
        let autor_koji_salje = req.body.autor_koji_salje ? JSON.parse(req.body.autor_koji_salje) : null;
        let konferencija = req.body.konferencija ? JSON.parse(req.body.konferencija) : null;
        let istorija_fajlova = [];

        if (req.file) {
            istorija_fajlova.push({ ime: req.file.filename, datum: new Date() });
        } 

        let last = await RadModel.findOne().sort({ id: -1 }).exec();
        let newId = last ? last.id + 1 : 1;
    
        new RadModel({ id: newId, naslov: naslov, kljucne_reci: kljucne_reci, oblast: oblast, apstrakt: apstrakt, 
        svi_autori: svi_autori, autori_za_korespodenciju: autori_za_korespodenciju, fajl: req.file ? req.file.filename : null, 
        istorija_fajlova: istorija_fajlova, autor_koji_salje: autor_koji_salje, datum_slanja: req.body.datum_slanja ? new Date(req.body.datum_slanja) : new Date(), 
        konferencija: konferencija, status: "registrovan" }).save().then(data => {
            if (data) {
                res.json({poruka: "Novi rad je uspesno dodat!"})
            }
            else {
                res.json({poruka: "Neuspesno dodavanje rada!"})
            }
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    dohvatiRadKorisnikaZaKonferenciju = async (req: express.Request, res: express.Response) => {
        let autor_koji_salje = req.body.autor_koji_salje;
        let konferencija = req.body.konferencija;

        RadModel.findOne({ autor_koji_salje: autor_koji_salje, konferencija: konferencija }).then((data) => {
            res.json(data);
        })
        .catch((err) => console.log(err));
    };

    izmeniRad = async (req: express.Request, res: express.Response) => {
        if ((req as any).fileValidationError) {
            res.json({ poruka: (req as any).fileValidationError });
            return;
        }

        let id = Number(req.body.id);
        let naslov = req.body.naslov;
        let kljucne_reci = req.body.kljucne_reci;
        let oblast = req.body.oblast;
        let apstrakt = req.body.apstrakt;
        let svi_autori = req.body.svi_autori;
        let autori_za_korespodenciju = req.body.autori_za_korespodenciju;

        let rad = await RadModel.findOne({ id }).populate('konferencija');
        if (!rad) {
            res.json({ poruka: "Rad sa datim ID-jem nije pronađen!" });
            return;
        }

        let konferencija = await KonferencijaModel.findOne({ id: Number(rad.konferencija.id) });

        if (konferencija && konferencija.ogranicenje_broj_radova != null) {
            if (rad.istorija_fajlova.length >= konferencija.ogranicenje_broj_radova) {
                res.json({ poruka: 'Maksimalan broj radova koji se moze poslati je: ' + konferencija.ogranicenje_broj_radova + '!' });
                return
            }
        }
        
        let istorija_fajlova = rad.istorija_fajlova || [];

        if (req.file) {
            istorija_fajlova.push({ ime: req.file.filename, datum: new Date() });

            rad.fajl = req.file.filename;
        }

        RadModel.findOneAndUpdate({ id: id }, { naslov: naslov, kljucne_reci: kljucne_reci, oblast: oblast, apstrakt: apstrakt,
        svi_autori: svi_autori, autori_za_korespodenciju: autori_za_korespodenciju, datum_slanja: new Date(), istorija_fajlova: istorija_fajlova, fajl: rad.fajl
        }).then(data => {
            if (data) res.json({ poruka: 'Uspesna promena rada!' });
            else res.json({ poruka: 'Neuspesna promena rada!' });
        }).catch((err) => console.log(err));
    };

    obrisiRad = (req: express.Request, res: express.Response) => {
        let id = req.body.id;

        RadModel.deleteOne({ id: id }).then(data => {
            if (data) {
                res.json({ poruka: 'Uspesno obrisan rad!' });
            }
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    predajRad = (req: express.Request, res: express.Response) => {
        let id = req.body.id;

        RadModel.findOneAndUpdate({ id: id, status: { $ne: 'predat na recenziju' } }, { status: 'predat na recenziju' }).then(data => {
            if (data) {
                res.json({ poruka: 'Uspesno predat rad na recenziju!' });
            }
            else {
                res.json({ poruka: 'Rad je već predat na recenziju ili ne postoji!' });
            }
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    dohvatiSveRadoveZaKonferenciju = (req: express.Request, res: express.Response) => {
        let konferencija = req.body.konferencija;

        RadModel.find({ konferencija: konferencija }).then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    prihvatiRad = (req: express.Request, res: express.Response) => {
        let id = req.body.id;

        RadModel.findOneAndUpdate({ id: id }, { status: "prihvacen" }).then(data => {
            res.json({ poruka: 'Uspesno prihvacen rad!' });
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    odbijRad = (req: express.Request, res: express.Response) => {
        let id = req.body.id;

        RadModel.findOneAndUpdate({ id: id }, { status: "odbijen" }).then(data => {
            res.json({ poruka: 'Uspesno odbijen rad!' });
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    dohvatiSveRadove = (req: express.Request, res: express.Response) => {
        RadModel.find().then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };
}