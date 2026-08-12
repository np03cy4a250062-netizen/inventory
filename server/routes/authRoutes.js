const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { login, register, listUsers, deleteUser } = require('../controllers/authController');

router.post('/login', login);
router.get('/users', authenticate, listUsers);
router.post('/register', authenticate, register);
router.delete('/users/:id', authenticate, deleteUser);

module.exports = router;