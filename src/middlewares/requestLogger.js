const logger = require('../utils/logger')

const requestLogger = (req, res, next) => {
    const start = Date.now()
    res.on('finish', () => {
        const duration = Date.now() - start
        logger.info('HTTP request', {
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            duration: duration,
            ip: req.ip,
            userAgent: req.get('user-agent')
        })
        // no next() here
    })
    next() // ✅ here, outside the finish event
}

module.exports = requestLogger