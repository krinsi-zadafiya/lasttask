require('dotenv').config();
const jwt = require('jsonwebtoken');
const pool = require('../db.js');
const express = require('express');
const app = express();
const router = express.Router();
app.use(express.json());
const apiKey = process.env.PGSECRETKEY;


router.post('/register', async (req, resp) => {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
        return resp.status(400).json({ message: "please provide all feilds." })
    }

    const new_user = 'insert into register(name,email,password)values($1,$2,$3)';
    pool.query(new_user, [name, email, password], (err, res) => {
        if (err) {
            resp.json({ message: "email is already exits." })
        } else {
            return resp.json({ message: "you are registered" })
        }
    })
})


router.post('/login', async (req, resp) => {
    const { email, password } = req.body

    if (!email || !password) {
        return resp.status(400).json({ message: "please provide all feilds." })
    }

    const user = await pool.query('select * from register where email=$1', [email]);

    if (user.rows.length === 0) {
        return resp.status(400).json({ message: "invaild email and password." });
    }

    const userdata = user.rows[0]

    const ismatch = password == userdata.password;
    if (!ismatch) {
        return resp.status(400).json({ message: "invaild credentials." });
    }

    //  resp.json({ user: { id: userdata.id, name: userdata.name, email: userdata.email } });

    console.log("🚀 ~ userdata:", userdata);

    jwt.sign({ id: userdata.id }, apiKey, { expiresIn: "300s" }, (err, token) => {
        resp.json({ token })
    })
})


function verifytoken(req, resp, next) {
    const header = req.headers['authorization'];
    if (typeof header !== 'undefined') {
        const bearer = header.split(" ");
        const token = bearer[1];
        req.token = token;
        next();

    } else {
        resp.json({
            message: "token is not vaild."
        })
    }

}

router.post('/home', verifytoken, (req, resp) => {
    jwt.verify(req.token, apiKey, (err, authdata) => {
        if (err) {
            resp.json({ message: "invaild token" })
        } else {
            resp.json({
                message: "token is valid", authdata
            })
        }
    })
})

app.get('food/:userId', async (req, res) => {
    const { userId } = req.params;
    const result = await pool.query('SELECT * FROM food WHERE user_id = $1', [userId]);
    res.json(result.rows);
});


router.get('/food', (req, resp) => {
    const get_data = 'select * from food';
    pool.query(get_data, (err, result) => {
        return resp.send(result.rows[0])
    })
})


router.post('/addfood', (req, resp) => {

    const { name, foodtype, price } = req.body
    if (!name || !foodtype || !price) {
        return resp.status(400).json({ message: "please provide all feilds." })
    }

    const new_food = 'insert into food(name,foodtype,price)values($1,$2,$3)';
    pool.query(new_food, [name, foodtype, price], (err, res) => {
        if (err) {
            resp.json({ message: "enter all fields." })
        } else {
            return resp.json({ message: "you add food" })
        }
    })
})


router.put('/updatefood/:id', async (req, resp) => {
    const id = req.params.id;
    const { name, foodtype, price } = req.body;

    const edit_food = "update food set name=$1, foodtype=$2 ,price=$3 where id=$4 ";
    const result = await pool.query(edit_food, [name, foodtype, price, id]);
    resp.json(result.rows)

})


router.delete('/deletefood/:id', async (req, resp) => {
    const id = req.params.id;
    const delete_food = 'delete from food where id=$1';
    const result = await pool.query(delete_food, [id], (err, res) => {
        return resp.json({ message: "you deleted food items" }, result)
    })
})

module.exports = router;     