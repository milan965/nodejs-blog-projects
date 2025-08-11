const express = require('express');

const port = 8000;

const app = express();

const connectDB = require('./config/db');

connectDB();

app.set('view engine', 'ejs');
const session = require('express-session');

const path = require('path');

app.use('/uploads',express.static(path.join(__dirname,'uploads')))

app.use(express.urlencoded());

app.use(session({
    secret: 'secretKey',
    resave: false,
    saveUninitialized: false,
}));

app.use((req, res, next) => {
    res.locals.user = req.session; // Now `user` is available in every EJS
    next();
});

app.use('/', require('./routes/indexRoute'));

app.listen(port, (err) => {
    if (err) {
        console.log("server not start on port");
        return false;
    }
    console.log(`server is start on port :- ${port}`);
    
})