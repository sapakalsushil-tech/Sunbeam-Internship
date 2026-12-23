//nodejs mysql connectivity

const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

async function displayallusers(){
    try{
        const db = await mysql.createConnection({
            host: process.env.localhost,
            user: process.env.root,
            password: process.env.sushil123,
            database: process.env.course_management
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