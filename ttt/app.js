const express = require('express');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const empruntRoutes = require('./routes/empruntRoutes');
const abonneRoutes = require('./routes/abonneRoutes');
const livreRoutes = require('./routes/livreRoutes');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Configuration des routes principales
app.use('/Emprunt', empruntRoutes);
app.use('/abonne', abonneRoutes);
app.use('/Livre', livreRoutes);

const PORT = process.env.PORT || 3000;

// Fonction de démarrage robuste
async function startServer() {
    try {
        // Empêcher Mongoose de bloquer infiniment les requêtes si la DB n'est pas connectée
        mongoose.set('bufferCommands', false);

        console.log('Tentative de connexion à MongoDB en local...');
        await mongoose.connect('mongodb://127.0.0.1:27017/gestion_emprunts', {
            serverSelectionTimeoutMS: 3000 // Timeout après 3 secondes au lieu de 30s
        });
        console.log('✅ Connexion à MongoDB local réussie !');
        
    } catch (err) {
        console.log('⚠️ MongoDB local introuvable ou éteint. Lancement de la base en mémoire (MongoMemoryServer)...');
        // Fallback sur une DB en mémoire pour que l'API reste toujours fonctionnelle
        const mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        await mongoose.connect(mongoUri);
        console.log('✅ Connexion à MongoDB Memory Server réussie !');
    }

    // Démarrer le serveur Express uniquement APRES la connexion à la base
    app.listen(PORT, () => {
        console.log(`🚀 Serveur démarré et prêt sur http://localhost:${PORT}`);
    });
}

startServer();

module.exports = app;
