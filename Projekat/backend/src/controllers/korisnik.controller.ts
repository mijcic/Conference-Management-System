import * as express from "express";
import KorisnikModel from "../models/korisnik";
import ResetTokenModel from "../models/resetToken";
import bcrypt from "bcrypt";
import crypto from "crypto";
import nodemailer from "nodemailer";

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

export class KorisnikController { 
    proveriKorisnickoIme = (req: express.Request, res: express.Response) => {
        let korisnicko_ime = req.body.korisnicko_ime;

        KorisnikModel.findOne({ korisnicko_ime: korisnicko_ime })
        .then((user) => {
            if (user != null) {
                res.json({poruka: "Vec postoji!"});
            }
            else {
                res.json({poruka: "Korisnik sa ovim korisnickim imenom ne postoji!"});
            }
        })
        .catch((err) => console.log(err));
    };

    proveriEmailAdresu = (req: express.Request, res: express.Response) => {
        let mejl = req.body.mejl;

        KorisnikModel.findOne({ mejl: mejl })
        .then((user) => {
            if (user != null) {
                res.json({poruka: "Vec postoji!"});
            }
            else {
                res.json({poruka: "Korisnik sa ovim mejlom ne postoji!"});
            }
        })
        .catch((err) => console.log(err));
    };

    register = async (req: express.Request, res: express.Response) => {
        if ((req as any).fileValidationError) {
            res.json({ poruka: (req as any).fileValidationError });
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

        let profilna_slika: string;

        if (req.file) {
            profilna_slika = req.file.filename;
        } 
        else {
            profilna_slika = 'default_user_photo.jpg';
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(lozinka, saltRounds);
 
        new KorisnikModel({ korisnicko_ime: korisnicko_ime, lozinka: hashedPassword, tip: tip, ime: ime, prezime: prezime, 
        kontakt_telefon: kontakt_telefon, mejl: mejl, organizacija: organizacija, datum_rodjenja: datum_rodjenja, 
        profilna_slika: profilna_slika }).save().then(data => {
            if (data) {
                res.json({poruka: "Novi korisnik je uspesno dodat!"})
            }
            else {
                res.json({poruka: "Neuspesna registracija!"})
            }
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    proveriKorisnickoImeILozinku = async (req: express.Request, res: express.Response) => {
        let korisnicko_ime = req.body.korisnicko_ime;
        let lozinka = req.body.lozinka;

        KorisnikModel.findOne({ korisnicko_ime: korisnicko_ime}).then(async (user) => {
            if (user == null) {
                res.json({ poruka: 'Korisnik sa ovim korisnickim imenom ne postoji!' });
            }
            else {
                if (user.lozinka) {
                    const match = await bcrypt.compare(lozinka, user.lozinka);
                    if (!match) {
                        res.json({ poruka: 'Stara lozinka korisnika nije tacna!' });
                    }
                    else {
                        res.json({ poruka: 'Lozinke se poklapaju!' });
                    }
                }
            }
        })
        .catch((err) => console.log(err));
    };

    promeniLozinkuKorisniku = async (req: express.Request, res: express.Response) => {
        let korisnicko_ime = req.body.korisnicko_ime;
        let lozinka = req.body.lozinka;

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(lozinka, saltRounds);

        KorisnikModel.findOneAndUpdate({ korisnicko_ime: korisnicko_ime }, { lozinka: hashedPassword }).then(data => {
            if (data) res.json({ poruka: 'Uspesna promena lozinke!' });
            else res.json({ poruka: 'Neuspesna promena lozinke!' });
        }).catch((err) => console.log(err));
    };

    login = (req: express.Request, res: express.Response) => {
        let korisnicko_ime = req.body.korisnicko_ime;
        let lozinka = req.body.lozinka;

        KorisnikModel.findOne({ korisnicko_ime: korisnicko_ime }).then(async (user) => {
            if (user == null) {
                res.json({poruka: "Korisnik sa ovim korisnickim imenom ne postoji!"})
            }
            else {
                if (user.lozinka) {
                    const match = await bcrypt.compare(lozinka, user.lozinka);
                    if (!match) {
                        res.json({poruka: "Lozinka nije tacna!"})
                    }
                    else {
                        res.json(user);
                    }
                }
            }
        })
        .catch((err) => console.log(err));
    };

    zaboravljenaLozinka = async (req: express.Request, res: express.Response) => {
        try {
            let mejl = req.body.mejl;
            let korisnik = await KorisnikModel.findOne({ mejl: mejl });

            if (!korisnik) {
                res.json({poruka: "Ne postoji korisnik sa ovom e-mail adresom!"});
                return;
            }

            let token = crypto.randomBytes(32).toString("hex");

            await ResetTokenModel.create({
                korisnicko_ime: korisnik.korisnicko_ime,
                token: token,
                expireAt: new Date(Date.now() + 1000 * 60 * 15)
            });

            const link = `http://localhost:4200/resetPassword/${token}`;

            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: "miaamarjanovicc@gmail.com",
                    pass: "igif kqww ioqi mqyo",
                }
            });

            if (!korisnik.mejl) {
                res.json({poruka: "Korisnik nema definisanu e-mail adresu!"});
                return;
            }

            await transporter.sendMail({
                from: "Konferencijski sistem <miaamarjanovicc@gmail.com>",
                to: korisnik.mejl,
                subject: "Reset lozinke",
                html: `<p>Klikni na link da postaviš novu lozinku:</p>
                        <a href="${link}">${link}</a><p>Link važi 15 minuta.</p>`,
            });

            res.json({ poruka: "Poslat je link za reset lozinke na e-mail." });
        }
        catch(err) {
            console.log(err)
        }        
    };

    postaviNovuLozinku = async (req: express.Request, res: express.Response) => {
        try {
            let token = req.body.token;
            let novaLozinka = req.body.novaLozinka;

            let resetToken = await ResetTokenModel.findOne({ token });

            if (!resetToken) {
                res.json({ poruka: "Token nije važeći ili je istekao." });
                return;
            }

            let korisnik = await KorisnikModel.findOne({ korisnicko_ime: resetToken.korisnicko_ime });

            if (!korisnik) {
                res.json({poruka: "Korisnik nije pronadjen!"});
                return;
            }

            let hashedPassword = await bcrypt.hash(novaLozinka, 10);
            
            KorisnikModel.findOneAndUpdate({ korisnicko_ime: resetToken.korisnicko_ime }, { lozinka: hashedPassword }).then(async data => {
                if (data) {
                    await ResetTokenModel.deleteOne({ token });
                    res.json({ poruka: 'Uspesna promena lozinke!' });
                } 
                else res.json({ poruka: 'Neuspesna promena lozinke!' });
            }).catch((err) => console.log(err));
        }
        catch(err) {
            console.log(err)
        }        
    };

    dohvatiSveRecenzente = (req: express.Request, res: express.Response) => {
        KorisnikModel.find({ tip: { $regex: /\brecenzent\b/i } }).then(data => {
            res.json(data)
        }).catch(err=>{
            console.log(err)
            res.json(err)
        })
    };

    dohvatiKorisnikaSaMejlom = (req: express.Request, res: express.Response) => {
        let mejl = req.body.mejl;

        KorisnikModel.findOne({ mejl: mejl })
        .then((user) => {
            res.json(user)
        })
        .catch((err) => console.log(err));
    };
}