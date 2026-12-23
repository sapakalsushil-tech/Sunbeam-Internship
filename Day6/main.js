//nodejs mysql connectivity

const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

async function displayallusers(){
    try{
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        })
        const [rows, fields] = await db.execute('SELECT * FROM users')
        console.log(rows)
        console.log("")
        console.log(fields)
        await db.end()
    } catch(err){
        console.log("Error:", err.message)

    }
}
console.log("main begins!")
displayAllusers()
console.log("main goodbye!")