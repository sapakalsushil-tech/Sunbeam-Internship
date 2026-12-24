const express = require('express')
const dotenv = require('dotenv')
dotenv.config()

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("hello soham!")})

app.get("/greet", (req, res) => {
    res.send("good morning soham!")
})

app.get("/products", (req, res) => {
    res.json({
        id: 1,
        title: "iphone",
        price:150000
    })
})

app.post("/products", (req, res) => {
    console.log("new product received:", req.body)
    res.send("product saved")
})

app.listen(process.env.PORT, (err) => {
    if (err) {
        console.error('server started at port ${process.env.PORT}')
    } else {
        console.log("server error:", err)
    }
})
