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
exports.KorisnikController = void 0;
const korisnik_1 = __importDefault(require("../models/korisnik"));
const resetToken_1 = __importDefault(require("../models/resetToken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const crypto_1 = __importDefault(require("crypto"));
const nodemailer_1 = __importDefault(require("nodemailer"));
// back:
// npm install --save-dev @types/multer
// npm install bcrypt
// npm install nodemailer
// npm install --save-dev @types/nodemailer
// front:
// npm install html2pdf.js --save
// npm install html2canvas jspdf
// npm install bootstrap
// npm install jspdf html2canvas
// npm install html2canvas
class KorisnikController {
    constructor() {
        this.proveriKorisnickoIme = (req, res) => {
            let korisnicko_ime = req.body.korisnicko_ime;
            korisnik_1.default.findOne({ korisnicko_ime: korisnicko_ime })
                .then((user) => {
                if (user != null) {
                    res.json({ poruka: "Vec postoji!" });
                }
                else {
                    res.json({ poruka: "Korisnik sa ovim korisnickim imenom ne postoji!" });
                }
            })
                .catch((err) => console.log(err));
        };
        this.proveriEmailAdresu = (req, res) => {
            let mejl = req.body.mejl;
            korisnik_1.default.findOne({ mejl: mejl })
                .then((user) => {
                if (user != null) {
                    res.json({ poruka: "Vec postoji!" });
                }
                else {
                    res.json({ poruka: "Korisnik sa ovim mejlom ne postoji!" });
                }
            })
                .catch((err) => console.log(err));
        };
        this.register = (req, res) => __awaiter(this, void 0, void 0, function* () {
            if (req.fileValidationError) {
                res.json({ poruka: req.fileValidationError });
                return;
            }
            let korisnicko_ime = req.body.korisnicko_ime;
            let lozinka = req.body.lozinka;
            let tip = req.body.tip;
            let ime = req.body.ime;
            let prezime = req.body.prezime;
            let kontakt_telefon = req.body.kontakt_telefon;
            let mejl = req.body.mejl;
            let organizacija = req.body.organizacija;
            let datum_rodjenja = new Date(req.body.datum_rodjenja);
            let profilna_slika;
            if (req.file) {
                profilna_slika = req.file.filename;
            }
            else {
                profilna_slika = 'default_user_photo.jpg';
            }
            const saltRounds = 10;
            const hashedPassword = yield bcrypt_1.default.hash(lozinka, saltRounds);
            new korisnik_1.default({ korisnicko_ime: korisnicko_ime, lozinka: hashedPassword, tip: tip, ime: ime, prezime: prezime,
                kontakt_telefon: kontakt_telefon, mejl: mejl, organizacija: organizacija, datum_rodjenja: datum_rodjenja,
                profilna_slika: profilna_slika }).save().then(data => {
                if (data) {
                    res.json({ poruka: "Novi korisnik je uspesno dodat!" });
                }
                else {
                    res.json({ poruka: "Neuspesna registracija!" });
                }
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        });
        this.proveriKorisnickoImeILozinku = (req, res) => __awaiter(this, void 0, void 0, function* () {
            let korisnicko_ime = req.body.korisnicko_ime;
            let lozinka = req.body.lozinka;
            korisnik_1.default.findOne({ korisnicko_ime: korisnicko_ime }).then((user) => __awaiter(this, void 0, void 0, function* () {
                if (user == null) {
                    res.json({ poruka: 'Korisnik sa ovim korisnickim imenom ne postoji!' });
                }
                else {
                    if (user.lozinka) {
                        const match = yield bcrypt_1.default.compare(lozinka, user.lozinka);
                        if (!match) {
                            res.json({ poruka: 'Stara lozinka korisnika nije tacna!' });
                        }
                        else {
                            res.json({ poruka: 'Lozinke se poklapaju!' });
                        }
                    }
                }
            }))
                .catch((err) => console.log(err));
        });
        this.promeniLozinkuKorisniku = (req, res) => __awaiter(this, void 0, void 0, function* () {
            let korisnicko_ime = req.body.korisnicko_ime;
            let lozinka = req.body.lozinka;
            const saltRounds = 10;
            const hashedPassword = yield bcrypt_1.default.hash(lozinka, saltRounds);
            korisnik_1.default.findOneAndUpdate({ korisnicko_ime: korisnicko_ime }, { lozinka: hashedPassword }).then(data => {
                if (data)
                    res.json({ poruka: 'Uspesna promena lozinke!' });
                else
                    res.json({ poruka: 'Neuspesna promena lozinke!' });
            }).catch((err) => console.log(err));
        });
        this.login = (req, res) => {
            let korisnicko_ime = req.body.korisnicko_ime;
            let lozinka = req.body.lozinka;
            korisnik_1.default.findOne({ korisnicko_ime: korisnicko_ime }).then((user) => __awaiter(this, void 0, void 0, function* () {
                if (user == null) {
                    res.json({ poruka: "Korisnik sa ovim korisnickim imenom ne postoji!" });
                }
                else {
                    if (user.lozinka) {
                        const match = yield bcrypt_1.default.compare(lozinka, user.lozinka);
                        if (!match) {
                            res.json({ poruka: "Lozinka nije tacna!" });
                        }
                        else {
                            res.json(user);
                        }
                    }
                }
            }))
                .catch((err) => console.log(err));
        };
        this.zaboravljenaLozinka = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                let mejl = req.body.mejl;
                let korisnik = yield korisnik_1.default.findOne({ mejl: mejl });
                if (!korisnik) {
                    res.json({ poruka: "Ne postoji korisnik sa ovom e-mail adresom!" });
                    return;
                }
                let token = crypto_1.default.randomBytes(32).toString("hex");
                yield resetToken_1.default.create({
                    korisnicko_ime: korisnik.korisnicko_ime,
                    token: token,
                    expireAt: new Date(Date.now() + 1000 * 60 * 15)
                });
                const link = `http://localhost:4200/resetPassword/${token}`;
                const transporter = nodemailer_1.default.createTransport({
                    service: "gmail",
                    auth: {
                        user: "miaamarjanovicc@gmail.com",
                        pass: "igif kqww ioqi mqyo",
                    }
                });
                if (!korisnik.mejl) {
                    res.json({ poruka: "Korisnik nema definisanu e-mail adresu!" });
                    return;
                }
                yield transporter.sendMail({
                    from: "Konferencijski sistem <miaamarjanovicc@gmail.com>",
                    to: korisnik.mejl,
                    subject: "Reset lozinke",
                    html: `<p>Klikni na link da postaviš novu lozinku:</p>
                        <a href="${link}">${link}</a><p>Link važi 15 minuta.</p>`,
                });
                res.json({ poruka: "Poslat je link za reset lozinke na e-mail." });
            }
            catch (err) {
                console.log(err);
            }
        });
        this.postaviNovuLozinku = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                let token = req.body.token;
                let novaLozinka = req.body.novaLozinka;
                let resetToken = yield resetToken_1.default.findOne({ token });
                if (!resetToken) {
                    res.json({ poruka: "Token nije važeći ili je istekao." });
                    return;
                }
                let korisnik = yield korisnik_1.default.findOne({ korisnicko_ime: resetToken.korisnicko_ime });
                if (!korisnik) {
                    res.json({ poruka: "Korisnik nije pronadjen!" });
                    return;
                }
                let hashedPassword = yield bcrypt_1.default.hash(novaLozinka, 10);
                korisnik_1.default.findOneAndUpdate({ korisnicko_ime: resetToken.korisnicko_ime }, { lozinka: hashedPassword }).then((data) => __awaiter(this, void 0, void 0, function* () {
                    if (data) {
                        yield resetToken_1.default.deleteOne({ token });
                        res.json({ poruka: 'Uspesna promena lozinke!' });
                    }
                    else
                        res.json({ poruka: 'Neuspesna promena lozinke!' });
                })).catch((err) => console.log(err));
            }
            catch (err) {
                console.log(err);
            }
        });
        this.dohvatiSveRecenzente = (req, res) => {
            korisnik_1.default.find({ tip: { $regex: /\brecenzent\b/i } }).then(data => {
                res.json(data);
            }).catch(err => {
                console.log(err);
                res.json(err);
            });
        };
        this.dohvatiKorisnikaSaMejlom = (req, res) => {
            let mejl = req.body.mejl;
            korisnik_1.default.findOne({ mejl: mejl })
                .then((user) => {
                res.json(user);
            })
                .catch((err) => console.log(err));
        };
    }
}
exports.KorisnikController = KorisnikController;
