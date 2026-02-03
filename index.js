const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors()); 
require('dotenv').config();
const port = process.env.PORT || 5001;

app.use(express.json()); //middleware use to convert your data in json data

//import todo routes
const todoRoutes = require('./routes/todos');

//mount the todo API routes
app.use("/api/v1/", todoRoutes);


//server listening
app.listen(port, () => {
  console.log(`server is running at listening at http://localhost:${port}`);
});

//database connection
const dbConnect = require('./config/database');
dbConnect();

app.get('/', (req, res) => {
    res.send("Welcome to todo api");
});
