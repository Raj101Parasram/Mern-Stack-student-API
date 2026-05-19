const express = require('express')

const mongoose = require('mongoose')

const dotenv = require('dotenv')

const cors = require('cors')

dotenv.config()

const app = express()

app.use(express.json())

app.use(cors())

app.use('/uploads', express.static('uploads'))

mongoose.connect(process.env.MONGO_URL)

.then(() => console.log("MongoDB Connected"))

.catch((err) => console.log(err))

const studentRoutes = require('./routes/studentRoutes')

const authRoutes = require('./routes/authRoutes')

app.use('/api/students', studentRoutes)

app.use('/api/auth', authRoutes)

app.listen(5000, () => {

    console.log("Server Running On Port 5000")
})