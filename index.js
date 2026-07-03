//import express
const express = require("express");

const server = express();

//Middleware
server.use(express.json());

//POST Request
server.post("/", (req, res) => {
    res.send("POST request successful!");
});

//GET Request
server.get("/", (req, res) => {
    res.send("GET request successful!");
});

//PUT Request
server.put("/", (req, res) => {
    res.send("PUT request successful!");
});

//DELETE Request
server.delete("/", (req, res) => {
    res.send("DELETE request successful!");
});


server.listen(3019, "localhost", () => {
    console.log(`Server is running on http://localhost:${3019}`)
});