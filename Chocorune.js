const express = require('express');
const dotenv = require('dotenv');
const mysql = require('mysql2');
const app = express();
const router = express.Router();
const ejs = require('ejs')
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

dotenv.config();

var connection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USERNAME,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

connection.connect(function (err) {
    if (err) throw err;
    console.log(`Connected to DB: ${process.env.MYSQL_DATABASE}`);
});

app.use(router);

router.get('/', (req, res) => {
    req.statusCode = 200;
    console.log('Retrieve a Home page');
    res.sendFile((__dirname + "/public/html/homepage.html"));
});

router.get('/search', (req, res) => {
    req.statusCode = 200;
    console.log('Retrieve a search page');
    res.sendFile((__dirname + "/public/html/search.html"));
});

router.post('/search', (req, res) => {
    req.statusCode = 200;
    const { category, productName, price, rating } = req.body;
    let sql = `SELECT * FROM Product WHERE 1`;
    if (category) {
        sql += ` AND category = '${category}'`;
        console.log('Search by Category');
        res.sendFile((__dirname + "/public/html/Menu.html"));
    }
    else if (productName) {
        sql += ` AND productName LIKE '%${productName}%'`;
        console.log('Search by ProductName');
        res.sendFile((__dirname + "/public/html/Detail.html"));
    }
    else if (price) {
        sql += ` AND price LIKE '%${price}%'`;
        console.log('Search by Price');
        res.sendFile((__dirname + "/public/html/Menu.html"));
    }
    else if (rating) {
        sql += ` AND rating LIKE '%${rating}%'`;
        console.log('Search by Rating');
        res.sendFile((__dirname + "/public/html/Menu.html"));
    }
    });



router.use(express.static("public"));


router.get('/About', (req,res) => {
    req.statusCode = 200;
    console.log('Retrieve an About page')
    res.sendFile((__dirname + "/public/html/About.html"))
});


router.get('/homepage', (req,res) => {
    req.statusCode = 200;
    console.log('Retrieve a Home page')
    res.sendFile((__dirname + "/public/html/homepage.html"))
});

router.get('/login',(req,res) => {
    req.statusCode = 200;
    console.log('Retrieve a Login')
    res.sendFile((__dirname + "/public/public/html/Login.html"))
});

router.get('/admin',(req,res) =>{
    req.statusCode=200;
    res.sendFile((__dirname + "/public/html/AdminManageProduct.html"))
});

router.use((req,res,next) => {
    res.statusCode = 404;
    console.log("404: Invalid accessed")
})

app.listen(process.env.PORT, function () {
    console.log("Server listening at Port " + process.env.PORT);});

