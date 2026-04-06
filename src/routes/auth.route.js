const express=require('express')
const router=express.Router()
const { signupValidator, loginValidator } = require('../validaters/auth.validator');
const authController = require('../controllers/auth.controller');
router.post('/signup',signupValidator,authController.signup)
router.post('/login',loginValidator,authController.login)
module.exports = router;