import express from 'express'
import cors from 'cors'
import bcrypt from 'bcrypt'
import pool from './db.js'
const app = express()
app.use(cors({origin:'*'}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.get('/',(req,res)=>{
    res.status(200).json({message:'hi im route default'})
})

app.post('/registerNewUser', async(req,res)=>{
    const {name,email,password} = req.body
    const passwordHash = await bcrypt.hash(password,10)
    const newUser = await pool.query(`insert into users(name,email,passwordHash) values('${name}','${email}','${passwordHash}')`)
    console.log(newUser)
    console.log('hashed',passwordHash)
    res.status(200).json({message:'new user registered'})

})
app.listen(3000,()=>{
    console.log('server running at port 3000')
})