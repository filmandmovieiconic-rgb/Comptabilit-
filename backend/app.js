const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// Moteur EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Fichiers statiques (CSS/JS)
app.use(express.static(path.join(__dirname, '../public')));

// Route principale
app.get('/', (req, res) => {
  res.render('index', { user: null });
});

// SQLite (inchangé)
const db = new sqlite3.Database(path.join(__dirname, '../db.sqlite'), (err) => {
  if (err) console.error(err.message);
  else console.log('Connecté à SQLite');
});

// Lancement serveur
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));