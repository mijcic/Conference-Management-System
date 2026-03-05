"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KonferencijaController = void 0;
const konferencija_1 = __importDefault(require("../models/konferencija"));
const korisnik_1 = __importDefault(require("../models/korisnik"));
const poziv_1 = __importDefault(require("../models/poziv"));
const nodemailer_1 = __importDefault(require("nodemailer"));
class KonferencijaController {
    constructor() {
        this.dodajNovuKonferenciju = (req, res) => {
            let naziv = req.body.naziv;
            let mesto = req.body.mesto;
            let vreme_odrzavanja_od = req.body.vreme_odrzavanja_od;
            let vreme_odrzavanja_do = req.body.vreme_odrzavanja_do;
            let pocetak_prijave = req.body.pocetak_prijave;
            let zavrsetak_prijave = req.body.zavrsetak_prijave;
            let oblast = req.body.oblast;
            let ogranicenje_broj_radova = req.body.ogranicenje_broj_radova;
            let recenzenti = req.body.recenzenti;
            const transporter = nodemailer_1.default.createTransport({
                service: "gmail",
                auth: {
                    user: "miaamarjanovicc@gmail.com",
                    pass: "igif kqww ioqi mqyo",
                }
            });
            const link = `http://localhost:4200/register`;
            let oblastiNiz = oblast.split(',').map((o) => o.trim()).filter((o) => o);
            konferencija_1.default.findOne({ mesto: mesto,
                $or: [
                    { vreme_odrzavanja_od: { $lte: new Date(vreme_odrzavanja_do) },
                        vreme_odrzavanja_do: { $gte: new Date(vreme_odrzavanja_od) } }
                ]
            }).then((data) => __awaiter(this, void 0, void 0, function* () {
                if (data != null) {
                    res.json({ poruka: "Vec postoji konferencija na ovom mestu u tom vremenskom periodu!" });
                }
                else {
                    let last = yield konferencija_1.default.findOne().sort({ id: -1 }).exec();
                    let newId = last ? last.id + 1 : 1;
                    new konferencija_1.default({ id: newId, naziv: naziv, mesto: mesto, vreme_odrzavanja_od: vreme_odrzavanja_od, vreme_odrzavanja_do: vreme_odrzavanja_do,
                        pocetak_prijave: pocetak_prijave, zavrsetak_prijave: zavrsetak_prijave, oblast: oblast, ogranicenje_broj_radova: ogranicenje_broj_radova, recenzenti: recenzenti
                    }).save().then((data1) => __awaiter(this, void 0, void 0, function* () {
                        if (data1) {
                            let mejlovi = recenzenti.split(',').map((m) => m.trim()).filter((m) => m);
                            for (let mejl of mejlovi) {
                                let korisnik = yield korisnik_1.default.findOne({ mejl });
                                if (!korisnik) {
                                    transporter.sendMail({
                                        from: 'Konferencijski sistem <miaamarjanovicc@gmail.com>',
                                        to: mejl,
                                        subject: `Poziv za recenziranje konferencije "${naziv}"`,
                                        html: `<p>Poštovani,</p>
                                            <p>Pozivamo Vas da učestvujete kao recenzent na konferenciji <b>${naziv}</b>.</p>
                                            <p>Molimo Vas da se registrujete preko linka <a href="${link}">${link}</a> kako biste mogli da ocenjujete radove.</p>`
                                    }, (err, info) => {
                                        if (err)
                                            console.log('Greška pri slanju emaila:', err);
                                        else
                                            console.log('Email poslat:', info.response);
                                    });
                                }
                                yield new poziv_1.default({ recenzent_mejl: mejl, konferencija: data1,
                                    oblasti_ocene: oblastiNiz.map((o) => ({ oblast: o, ocena: 0 })) }).save().then().
                                    catch(err => {
                                    console.log(err);
                                    res.json(err);
                                });
                            }
                            res.json({ poruka: "Nova konferencija je uspesno dodata i pozivnice su poslati neregistrovanim recenzentima!" });
                        }
                        else {
                            res.json({ poruka: "Neuspesno dodavanje nove konferencije!" });
                        }
                    })).catch(err => {
                        console.log(err);
                        res.json(err);
                    });
                }
            }))
                .catch((err) => console.log(err));
        };
        this.dohvatiSveKonferencijeOtvoreneZaPredaju = (req, res) => {
            let danas = new Date();
            konferencija_1.default.find({ pocetak_prijave: { $lte: danas }, zavrsetak_prijave: { $gte: danas } }).then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.dohvatiSveKonferencije = (req, res) => {
            konferencija_1.default.find().then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.dohvatiPoziveZaRecenzenta = (req, res) => {
            let recenzent_mejl = req.body.recenzent_mejl;
            poziv_1.default.find({ recenzent_mejl: recenzent_mejl }).populate('konferencija').then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.sacuvajOceneZaPoziv = (req, res) => {
            let recenzent_mejl = req.body.recenzent_mejl;
            let konferencija = req.body.konferencija;
            let oblasti_ocene = req.body.oblasti_ocene;
            poziv_1.default.findOneAndUpdate({ recenzent_mejl: recenzent_mejl, konferencija: konferencija }, { oblasti_ocene: oblasti_ocene }).then((data) => __awaiter(this, void 0, void 0, function* () {
                if (data) {
                    res.json({ poruka: 'Ocene kompetentnosti su unete uspesno!' });
                }
                else
                    res.json({ poruka: 'Ocene kompetentnosti su unete bezuspesno!' });
            })).catch((err) => console.log(err));
        };
        this.dohvatiPozivZaRecenzentaIKonferenciju = (req, res) => {
            let recenzent_mejl = req.body.recenzent_mejl;
            let konferencija = req.body.konferencija;
            poziv_1.default.findOne({ recenzent_mejl: recenzent_mejl, konferencija: konferencija }).then(data => {
                res.json(data);
            }).catch((err) => console.log(err));
        };
    }
}
exports.KonferencijaController = KonferencijaController;
