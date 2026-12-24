//nodejs mysql connectivity

const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

async function displayallusers(){
    try{
        const db = await mysql.createConnection({
            host: process.env.DB_host,
            user: process.env.DB_user,
            password: process.env.DB_password,
            database: process.env.DB_name
        })
        const [rows, fields] = await db.execute('select * from modules')
        console.log(rows)
        console.log("")
        console.log(fields)
        await db.end()
    } catch(err){
        console.log("Error:", err.message)

    }
}
console.log("main begins!")
displayallusers()
console.log("main goodbye!")