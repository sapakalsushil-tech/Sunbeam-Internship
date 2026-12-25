const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')

const app = express()
app.use(express.json())

app.get("/books",async (req, res) => {
    const sql = "SELECT * FROM books"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.get("/books/:bookid", async (req, res) => {
    const sql="SELECT * FROM books WHERE bookid=?"
    const [rows] = await db.execute(sql,[req.params.bookid])
    if(rows[0])
    res.json(rows[0])
else
    res.json("book not found")
})

app.post("/books", async (req, res) => {
    const sql = "INSERT INTO books(title, author, price) VALUES(?,?,?)"

    const { title, author, price } = req.body

    const [result] = await db.execute(sql, [title, author, price])

    if (result.affectedRows === 1)
        res.json("book saved")
    else
        res.json("book not saved")
})

app.put("/books/:bookid", async (req, res) => {

    const sql = "UPDATE books SET title=?, author=?, price=? WHERE bookid=?"

    const { title, author, price } = req.body

    const [result] = await db.execute(sql, [
        title,
        author,
        price,
        req.params.bookid
    ])

    if (result.affectedRows === 1)
        res.json("book updated")
    else
        res.json("book not updated")
})

app.patch("/books/:bookid", async (req, res) => {
    const sql ="update books set price=? where bookid=?"
    const [result] = await db.execute(sql,[req.body.price, req.params.bookid])
    if(result.affectedRows===1)
        res.json("book price updated")
    else
        res.json("book price not updated")
})

app.delete("/books/:bookid", async (req, res) => {
    const sql = "DELETE FROM books WHERE bookid=?"
    const [result] = await db.execute(sql,[req.params.bookid])
    if(result.affectedRows===1)
        res.json("book deleted")
    else
        res.json("book not deleted")
})

app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})