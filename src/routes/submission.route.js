const express=require('express')
const router=express.Router()
const { createSubmissionValidator } = require('../validaters/submission.validator');
const submissionController = require('../controllers/submission.controller');
const authMiddleware=require('../middlewares/auth.middlware')
router.post('/submission',authMiddleware,createSubmissionValidator,submissionController.createSubmission)
router.get('/submission/:id',authMiddleware,submissionController.getSubmission)
router.put('/submission/:id',authMiddleware,submissionController.updateSubmission)
router.delete('/submission/:id',authMiddleware,submissionController.deleteSubmission)
module.exports=router