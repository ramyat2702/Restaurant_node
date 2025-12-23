const express = require('express');
const app = express()


const db = require('./db.js')

const bodyParser = require('body-parser');//To parse data sent by client intlo JSON format & is saved at req.body
app.use(bodyParser.json())

// IMPORT ROUTES
const personRoutes = require('./routes/personsRoutes');
const menuRoutes=require('./routes/menuRoutes')

app.use('/person', personRoutes);
app.use('/menu',menuRoutes);



//get()
app.get('/', (req, res) => {
    res.send("Hello World!! Ready to serve");
})


app.listen(3000, () => {
    console.log("App is running at port:3000/")
})