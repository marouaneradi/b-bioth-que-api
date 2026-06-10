const express = require('express');
const router = express.Router();
const livreController = require('../controllers/livreController');

router.post('/', livreController.createLivre);

// Sous-ressource demandée
router.get('/:code/emprunts', livreController.getEmpruntsByLivre);

module.exports = router;
