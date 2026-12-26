const express = require('express')
const db = require('./db')
const router = express.Router()
require('dotenv').config()
const {success , error} = require('./util')
const {authenticate} = require('./auth')

router.get("/", authenticate, async(requestAnimationFrame, res)=> {
    const sql = "select * from books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

 module.exports = router