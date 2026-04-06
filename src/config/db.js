const mongoose = require('mongoose');

const connectDB=async()=>{
    try {
        console.log("Connecting to MongoDB...")
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongoose Database connected sucessfully")
    } catch (error) {
        console.error("❌ DB connection error:", error.message);
        process.exit(1);
    }
}
module.exports = connectDB;