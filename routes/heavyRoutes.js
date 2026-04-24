const express = require('express');
const router = express.Router();
const heavyController = require('../controllers/heavyController');

router.get('/heavy-sync', heavyController.heavySync);
router.get('/heavy-async', heavyController.heavyAsync);

module.exports = router;