require('dotenv').config()
const connectDB = require('./src/config/db')
const logger = require('./src/utils/logger')

const PORT = process.env.PORT || 5000

const start = async () => {
    try {
        await connectDB()

        const app = require('./src/app')

        app.listen(PORT, () => {
            console.log("🔥 SERVER STARTED")
            logger.info(`Server running on http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error("❌ Failed to start server:", error)
        process.exit(1)
    }
}

start()