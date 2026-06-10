const mongoose = require('mongoose');

const livreSchema = new mongoose.Schema({
    NumLivre: { type: String, required: true, unique: true },
    TypeLivre: { type: String, required: true },
    Titre: { type: String, required: true },
    NbrExemplaire: { type: Number, required: true }
});

module.exports = mongoose.model('Livre', livreSchema);
