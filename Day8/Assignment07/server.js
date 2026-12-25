
const db = require('./db')



async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        console.log("Users:", rows)
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function testConnection() {
    try {
        const connection = await db.getConnection();

        console.log("Database connected successfully!");

        connection.release();
    }
    catch (err) {
        console.log("Database connection failed:", err.message);
    }
}

testConnection();

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function updatePassword(userId, newPasswd) {
    try {
        const sql = "UPDATE users SET passwd=? WHERE id=?"
        const [result] = await db.execute(sql, [newPasswd, userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}
const pool = require("./db");

app.get("/students", async (req, res) => {
    try {
        const [result] = await pool.query("SELECT * FROM students");

        res.json(result);

    } catch (err) {
        console.log(err);
        res.status(500).send("Database error");
    }
});

async function main() {
    try {
        // const users = await getAllUsers()
        // console.log(users)

        // const email = 'nilesh1@gmail.com'
        // const user = await getUserByEmail(email)
        // if (user != null)
        //    console.log("Found:", user)
        // else
        //    console.log("User Not Found")

        // const count = await updatePassword(111, 'admin#1234')
        // console.log("Passwords changed:", count)
    } catch(err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()