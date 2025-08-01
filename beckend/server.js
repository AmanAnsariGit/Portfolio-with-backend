require('dotenv').config()
const express = require("express")
const mongoose = require("mongoose")
const app = express()
const userRoutes = require('./routes/user')
const connectDB = require('./config/db')

app.use(express.json({ limit: '20mb' })) // Increased limit to handle base64 image uploads

connectDB()

app.use('/api/users', userRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
