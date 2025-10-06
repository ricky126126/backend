require('dotenv').config()
const express = require('express')
const connection = require('./src/db/db')
const notemodel = require('./src/models/notemodel')

const app = express()

connection()

app.use(express.json())

app.post('/notes', async(req,res)=>{

    const {title,content} = req.body

    console.log(title,content)

 await notemodel.create({
       title,
       content
    })

    res.json({
        message:'note successfully created'
    })

})


app.listen(3000,()=>{
    console.log('server is running on port 3000')
})