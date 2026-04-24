const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'hiremathvijayalaxmi33@gmail.com',
        pass:'ojdu agae ykvv dvql'
    }
})

module.exports = transporter