const express=require('express');
const nodemon = require('nodemon');
const path=require('path')
const mysql = require('mysql2');
const app = express();
const router = express.Router();
app.use(router)

const dotenv = require("dotenv");
require('dotenv').config();

router.use(express.json());
router.use(express.urlencoded({extended: true }));

var connection = mysql.createConnection ({
    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password : process.env.DB_PASS,
    database : process.env.DB_NAME
    }); 

    connection.connect(function(err){
    if(err) throw err;
    console.log(`Connect to Database: ${process.env.DB_NAME}`);
    });
        
    router.get('/students',(req,res) => {
    connection.query("Select * from personal_info", function (error,results) { 
    if (error) throw error;
    return res.send({ error: false, data: results, message: 'Student list.' });
    });
    });
        
    router.post('/student',(req,res) => {
    let student = req.body.personal_info;
    console.log(student);
    if (!student) {
    return res.status(400).send({ error: true, message: 'Please provide student information' });}
    connection.query("INSERT INTO personal_info SET ? ", student,function (error,results) { 
    if (error) throw error;
    return res.send({error: false, data: results.affectedRows, message: 'New student has been created successfully.'});
    });
    });

    router.put('/student',function(req,res) {
    let student_id = req.body.personal_info.StudentID;
    let student = req.body.personal_info;
    console.log(student_id);
    if (!student_id || !student) {
    return res.status(400).send({ error: student, message: 'Please provide student information' }); }
    connection.query("UPDATE personal_info set ? WHERE StudentID = ?",[student,student_id], function (error,results) {
    if (error) throw error;
    return res.send({error: false, data: results.affectedRows, message: 'Student has been updated successfully.'})
    });
    });
        
    router.delete('/student',(req,res) => {
    let student_id = req.body.personal_info.StudentID;
    if (!student_id) {
    return res.status(400).send({ error: true, message: 'Please provide student_id' });}
    connection.query('DELETE FROM personal_info WHERE StudentID = ?', [student_id], function (error,results) {
    if (error) throw error;
    return res.send({ error: false, data: results.affectedRows, message: 'Student has been deleted successfully.' });
    });
    });
        
    router.get('/student/:id',function(req,res) {
    let student_id = req.body.personal_info.StudentID;
    if (!student_id) {
    return res.status(400).send({ error: true, message: 'Please provide student id.' });}
    connection.query('SELECT * FROM personal_info where StudentID=?', student_id, function (error,results) { //select
    if (error) throw error;
    return res.send({ error: false, data: results[0], message: 'Student retrieved' });
    });
    });

    app.listen(process.env.PORT,()=>{
    console.log(`Server listening on port: ${process.env.PORT}`)

    })