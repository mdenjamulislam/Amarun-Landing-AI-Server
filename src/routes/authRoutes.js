const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const asyncWrapper = require('../utils/asyncWrapper');

router.post('/login', asyncWrapper(authController.login));
router.post('/register', asyncWrapper(authController.register));

module.exports = router;
