const express=require('express')
const router=express.Router()
const { createProfileValidator } = require('../validaters/profile.validator');
const profileController = require('../controllers/profile.controller');
const authMiddleware=require('../middlewares/auth.middlware')
router.post('/profile',authMiddleware,createProfileValidator,profileController.createProfile)
router.get('/profile',authMiddleware,profileController.getProfile)
module.exports = router;