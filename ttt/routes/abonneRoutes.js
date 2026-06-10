const express = require('express');
const router = express.Router();
const abonneController = require('../controllers/abonneController');

router.get('/', abonneController.getAllAbonnes);
router.get('/:cin', abonneController.getAbonneById);
router.post('/', abonneController.createAbonne);
router.delete('/:cin', abonneController.deleteAbonne);

// Sous-ressource demandée
router.put('/:cin/emprunts', abonneController.updateEmpruntsAbonne);

module.exports = router;
