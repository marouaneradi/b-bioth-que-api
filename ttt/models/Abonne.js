const mongoose = require('mongoose');

const abonneSchema = new mongoose.Schema({
    CIN: { type: String, required: true, unique: true },
    Nom: { type: String, required: true },
    Prenom: { type: String, required: true },
    Classe: { type: String, required: true }
});

module.exports = mongoose.model('Abonne', abonneSchema);
