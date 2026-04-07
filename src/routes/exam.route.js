const express=require('express')
const router=express.Router()
const { createExamValidator } = require('../validaters/exam.validator');
const examController = require('../controllers/exam.controller');
const authMiddleware=require('../middlewares/auth.middlware')
router.post('/exam',authMiddleware,createExamValidator,examController.createExam)
router.get('/exam/:id',authMiddleware,examController.getExam)
router.put('/exam/:id',authMiddleware,examController.updateExam)
router.delete('/exam/:id',authMiddleware,examController.deleteExam)
module.exports = router;