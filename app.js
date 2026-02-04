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

//5. feladat
app.get(BASE_URL + "/telepulesfo", (req, res) => {
  const sql = `SELECT telepules, COUNT(*) as fo FROM diakok GROUP BY telepules ORDER BY fo DESC`;

  try {
    const rows = db.prepare(sql).all();
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

//6. feladat
app.get(BASE_URL + "/tantargyak", (req, res) => {
  const sql = `SELECT DISTINCT targy FROM orak ORDER BY targy ASC`;
  try {
    const rows = db.prepare(sql).all();
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

//7. feladat
app.get(BASE_URL + "/tanar", (req, res) => {
  let { nev, datum } = req.query;
  datum = datum.replace("-", ".");
  const sql = `SELECT diakok.nev, diakok.email, diakok.telefon FROM diakok INNER JOIN kapcsolo ON diakok.id = kapcsolo.diakid
  INNER JOIN orak ON kapcsolo.oraid = orak.id WHERE orak.tanar = ? AND orak.datum = ?`;
  try {
    const rows = db.prepare(sql).all();
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

//8. feladat
app.get(BASE_URL + "/telepulesrol", (req, res) => {
  const kertNev = req.query.nev;
  const sql = `SELECT nev FROM diakok WHERE telepules = (SELECT telepules FROM diakok WHERE nev = ?) AND nev != ?`;
  try {
    const rows = db.prepare(sql).all(kertNev, kertNev);
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Adatbázis hiba: " + err.message });
  }
});

//9. feladat
app.get(BASE_URL + "/szabad", (req, res) => {
  const sql = `SELECT orak.datum, orak.orasorszam, orak.targy, orak.tanar, (orak.ferohely - COUNT(kapcsolo.diakid)) as szabad FROM orak LEFT JOIN kapcsolo ON orak.id = kapcsolo.oraid GROUP BY orak.id HAVING szabad > 0 ORDER BY szabad DESC`;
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
