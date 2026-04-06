const winston = require('winston')
const path = require('path')

const logDir = path.join(__dirname, '../logs')

// Custom format for production (JSON)
const prodFormat = winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
)

// Custom format for development (readable)
const devFormat = winston.format.combine(
    winston.format.colorize(),
    winston.format.timestamp({ format: 'HH:mm:ss' }),
    winston.format.printf(({ level, message, timestamp, stack }) => {
        return `${timestamp} ${level}: ${stack || message}`
    })
)

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.NODE_ENV === 'production' ? prodFormat : devFormat,
    transports: [
        // Console
        new winston.transports.Console(),

        // Error file
        new winston.transports.File({
            filename: path.join(logDir, 'error.log'),
            level: 'error'
        }),

        // Combined logs
        new winston.transports.File({
            filename: path.join(logDir, 'combined.log')
        })
    ],
    exceptionHandlers: [
        new winston.transports.File({
            filename: path.join(logDir, 'exceptions.log')
        })
    ],
    rejectionHandlers: [
        new winston.transports.File({
            filename: path.join(logDir, 'rejections.log')
        })
    ]
})

module.exports = logger