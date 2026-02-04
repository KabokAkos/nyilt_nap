import express from "express";
import db from "./data/db.js";

const PORT = 3321;
const app = express();

app.use(express.json());

const BASE_URL = "/nyiltnap/v1";

//2. feladat
app.get(BASE_URL + "/telepules", (req, res) => {
  try {
    const telepulesNev = req.query.nev;
    const sql = `SELECT nev FROM diakok WHERE telepules = ?`;
    const rows = db.prepare(sql).all(telepulesNev);
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

//3. feladat
app.get(BASE_URL + "/tanora", (req, res) => {
  const sql = `SELECT datum, terem, orasorszam FROM orak WHERE targy = 'angol' ORDER BY datum ASC, orasorszam ASC`;
  try {
    const rows = db.prepare(sql).all();
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

//4. feladat
app.get(BASE_URL + "/9-matematika-fizika", (req, res) => {
  const sql = `SELECT csoport, targy, datum FROM orak WHERE csoport LIKE '9%' AND targy IN ('matematika', 'fizika') ORDER BY targy ASC`;
  try {
    const rows = db.prepare(sql).all();
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Szerver fut: http://localhost:${PORT}`);
});
