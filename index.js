const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const connectDB = require('./utils/db')
const userRoute = require('./routes/userRoute')
const studentRoute = require('./routes/studentRoute')


const server = express()
server.use(cors())
server.use(bodyParser.json())
server.use('/api',userRoute)
server.use('/student',studentRoute)

connectDB()

server.listen(8055,()=>{
    console.log('Server started listening on port 8055')
})