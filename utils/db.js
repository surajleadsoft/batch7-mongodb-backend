const mongoose = require('mongoose')

const connectDB = async ()=>{
    try{
        await mongoose.connect(
            'mongodb+srv://surajleadsoft_db_user:LeadSoft%40123@db.tfhkywu.mongodb.net/batch7')
        console.log('Database connected !!')
    }catch(err){
        console.log('Failed database connection !!')
        console.log(err)
    }
}

module.exports = connectDB