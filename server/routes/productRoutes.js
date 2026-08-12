const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const upload = require('../middleware/upload');
const ctrl = require('../controllers/productController');

router.get('/', authenticate, ctrl.getAll);
router.get('/:id', authenticate, ctrl.getOne);
router.post('/', authenticate, upload.single('image'), ctrl.create);
router.put('/:id', authenticate, upload.single('image'), ctrl.update);
router.delete('/:id', authenticate, ctrl.remove);

module.exports = router;
