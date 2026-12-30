const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

async function testConnection() {
    try {
        const connection = await db.getConnection();
        console.log("Database connected successfully!");
        connection.release();
    } catch (err) {
        console.log("Database connection failed:", err.message);
    }
}

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users");
        return rows;
    } catch (err) {
        console.log("ERROR:", err);
        throw err;
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?";
        const [rows] = await db.execute(sql, [email]);
        return rows[0] || null;
    } catch (err) {
        console.log("ERROR:", err);
        throw err;
    }
}

async function updatePassword(userId, newPasswd) {
    try {
        const sql = "UPDATE users SET passwd = ? WHERE id = ?";
        const [result] = await db.execute(sql, [newPasswd, userId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR:", err);
        throw err;
    }
}

app.get("/students", async (req, res) => {
    try {
        const [result] = await db.query("SELECT * FROM students");
        res.json(result);
    } catch (err) {
        console.log(err);
        res.status(500).send("Database error");
    }
});

app.get("/users", async (req, res) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).send("Database error");
    }
});

app.get("/users/:email", async (req, res) => {
    try {
        const email = req.params.email;
        const user = await getUserByEmail(email);

        if (user != null) {
            res.json(user);
        } else {
            res.status(404).send("User Not Found");
        }
    } catch (err) {
        res.status(500).send("Database error");
    }
});

app.put("/users/:id/password", async (req, res) => {
    try {
        const userId = req.params.id;
        const { newPasswd } = req.body;

        if (!newPasswd) {
            return res.status(400).send("Password is required");
        }

        const count = await updatePassword(userId, newPasswd);

        if (count > 0) {
            res.send("Password updated successfully!");
        } else {
            res.status(404).send("User Not Found");
        }
    } catch (err) {
        res.status(500).send("Database error");
    }
});

async function main() {
    try {
        await testConnection();

        // const users = await getAllUsers();
        // console.log("All Users:", users);

        const email = 'niraj@gmail.com';
        const user = await getUserByEmail(email);

        if (user != null) {
            console.log("Found:", user);
        } else {
            console.log("User Not Found");
        }

    } catch (err) {
        console.log("ERROR:", err);
    }
}

main();

const PORT = 3000;

app.listen(PORT, async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    await main();
}); 