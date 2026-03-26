const express = require('express');
const cors = require('cors');
const app = express();

const usersRouter = require('./routes/auth');

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use('/', usersRouter);

app.listen(3001, () => {
    console.log("Backend running port 3001");
});



// const express = require("express");
// const jwt = require("jsonwebtoken");

// const app = express();

// // your route


// app.listen(5000);