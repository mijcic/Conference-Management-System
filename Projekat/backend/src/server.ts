import express from 'express'
import cors from "cors";
import mongoose from "mongoose";
import userRouter from "./routers/korisnik.router";
import oblastRouter from "./routers/oblast.router";
import konferencijaRouter from "./routers/konferencija.router";
import radRouter from "./routers/rad.router";
import recenzijaRouter from "./routers/recenzija.router";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/konferencije");
const connection = mongoose.connection;
connection.once("open", () => {
  console.log("db connection ok");
});

const router = express.Router();

router.use("/korisnici", userRouter);
router.use("/oblasti", oblastRouter);
router.use("/konferencije", konferencijaRouter);
router.use("/radovi", radRouter);
router.use("/recenzije", recenzijaRouter);

app.use("/", router);

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get('/', (req,res)=> {res.send("Hello world!")})
app.listen(4000, ()=>console.log('Express running on port 4000'))
