const express=require('express')
const app=express()
const requestLogger = require('./middlewares/requestLogger')
const errorHandler = require('./middlewares/errorHandler')
app.use(express.json())
app.use(express.text({ type: 'text/plain' }))
//import route
app.use(requestLogger)

const authRoute=require('./routes/auth.route')
const profileRoute=require('./routes/profile.route')
const examRoute=require('./routes/exam.route')
const submissionRoute=require('./routes/submission.route')
app.use('/api/auth', authRoute);
app.use('/api/',profileRoute);
app.use('/api/',examRoute);
app.use('/api/',submissionRoute);
app.use(errorHandler)

module.exports = app;