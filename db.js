
const mongoose=require('mongoose');

//define mongoDB URL
const mongoURL='mongodb://localhost:27017/hotels' //replace 'mydatabase'with your database name

//Setup mongoDB connection
mongoose.connect(mongoURL),{
    useNewUrlParser:true,
    UseUnifiedTopology:true
}

//get default connection
//Mongoose maintains a deafult connection object representing mongoDB connections
const db=mongoose.connection;

//Define event listeners for database connection 
db.on('connected',()=>{
    console.log("Connected to MongoDB server")
})


db.on('error',()=>{
    console.log("MongoDB Connection Error")
})


db.on('disconnected',()=>{
    console.log("MongoDB disconnected")
})

//export the database connection use it in other parts of node.js application
module.exports=db;



//changes made to test git status ->git push for updating actual file.