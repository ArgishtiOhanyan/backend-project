const express = require('express');
const bookController = require('../controllers/book.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', bookController.get);
router.post('/', bookController.create);

router.get('/:id', bookController.getOne);
router.put('/:id', bookController.update);
router.delete('/:id', bookController.remove);

module.exports = router;