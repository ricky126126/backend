const mongoose = require('mongoose')

const notescehma = new mongoose.Schema({
    title : String,
    content:String
})

const model = mongoose.model('rouhnote', notescehma)


module.exports = model