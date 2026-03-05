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
exports.RadController = void 0;
const rad_1 = __importDefault(require("../models/rad"));
const konferencija_1 = __importDefault(require("../models/konferencija"));
class RadController {
    constructor() {
        this.dodajRad = (req, res) => __awaiter(this, void 0, void 0, function* () {
            if (req.fileValidationError) {
                res.json({ poruka: req.fileValidationError });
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
            let last = yield rad_1.default.findOne().sort({ id: -1 }).exec();
            let newId = last ? last.id + 1 : 1;
            new rad_1.default({ id: newId, naslov: naslov, kljucne_reci: kljucne_reci, oblast: oblast, apstrakt: apstrakt,
                svi_autori: svi_autori, autori_za_korespodenciju: autori_za_korespodenciju, fajl: req.file ? req.file.filename : null,
                istorija_fajlova: istorija_fajlova, autor_koji_salje: autor_koji_salje, datum_slanja: req.body.datum_slanja ? new Date(req.body.datum_slanja) : new Date(),
                konferencija: konferencija, status: "registrovan" }).save().then(data => {
                if (data) {
                    res.json({ poruka: "Novi rad je uspesno dodat!" });
                }
                else {
                    res.json({ poruka: "Neuspesno dodavanje rada!" });
                }
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        });
        this.dohvatiRadKorisnikaZaKonferenciju = (req, res) => __awaiter(this, void 0, void 0, function* () {
            let autor_koji_salje = req.body.autor_koji_salje;
            let konferencija = req.body.konferencija;
            rad_1.default.findOne({ autor_koji_salje: autor_koji_salje, konferencija: konferencija }).then((data) => {
                res.json(data);
            })
                .catch((err) => console.log(err));
        });
        this.izmeniRad = (req, res) => __awaiter(this, void 0, void 0, function* () {
            if (req.fileValidationError) {
                res.json({ poruka: req.fileValidationError });
                return;
            }
            let id = Number(req.body.id);
            let naslov = req.body.naslov;
            let kljucne_reci = req.body.kljucne_reci;
            let oblast = req.body.oblast;
            let apstrakt = req.body.apstrakt;
            let svi_autori = req.body.svi_autori;
            let autori_za_korespodenciju = req.body.autori_za_korespodenciju;
            let rad = yield rad_1.default.findOne({ id }).populate('konferencija');
            if (!rad) {
                res.json({ poruka: "Rad sa datim ID-jem nije pronađen!" });
                return;
            }
            let konferencija = yield konferencija_1.default.findOne({ id: Number(rad.konferencija.id) });
            if (konferencija && konferencija.ogranicenje_broj_radova != null) {
                if (rad.istorija_fajlova.length >= konferencija.ogranicenje_broj_radova) {
                    res.json({ poruka: 'Maksimalan broj radova koji se moze poslati je: ' + konferencija.ogranicenje_broj_radova + '!' });
                    return;
                }
            }
            let istorija_fajlova = rad.istorija_fajlova || [];
            if (req.file) {
                istorija_fajlova.push({ ime: req.file.filename, datum: new Date() });
                rad.fajl = req.file.filename;
            }
            rad_1.default.findOneAndUpdate({ id: id }, { naslov: naslov, kljucne_reci: kljucne_reci, oblast: oblast, apstrakt: apstrakt,
                svi_autori: svi_autori, autori_za_korespodenciju: autori_za_korespodenciju, datum_slanja: new Date(), istorija_fajlova: istorija_fajlova, fajl: rad.fajl
            }).then(data => {
                if (data)
                    res.json({ poruka: 'Uspesna promena rada!' });
                else
                    res.json({ poruka: 'Neuspesna promena rada!' });
            }).catch((err) => console.log(err));
        });
        this.obrisiRad = (req, res) => {
            let id = req.body.id;
            rad_1.default.deleteOne({ id: id }).then(data => {
                if (data) {
                    res.json({ poruka: 'Uspesno obrisan rad!' });
                }
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.predajRad = (req, res) => {
            let id = req.body.id;
            rad_1.default.findOneAndUpdate({ id: id, status: { $ne: 'predat na recenziju' } }, { status: 'predat na recenziju' }).then(data => {
                if (data) {
                    res.json({ poruka: 'Uspesno predat rad na recenziju!' });
                }
                else {
                    res.json({ poruka: 'Rad je već predat na recenziju ili ne postoji!' });
                }
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.dohvatiSveRadoveZaKonferenciju = (req, res) => {
            let konferencija = req.body.konferencija;
            rad_1.default.find({ konferencija: konferencija }).then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.prihvatiRad = (req, res) => {
            let id = req.body.id;
            rad_1.default.findOneAndUpdate({ id: id }, { status: "prihvacen" }).then(data => {
                res.json({ poruka: 'Uspesno prihvacen rad!' });
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.odbijRad = (req, res) => {
            let id = req.body.id;
            rad_1.default.findOneAndUpdate({ id: id }, { status: "odbijen" }).then(data => {
                res.json({ poruka: 'Uspesno odbijen rad!' });
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.dohvatiSveRadove = (req, res) => {
            rad_1.default.find().then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
    }
}
exports.RadController = RadController;
