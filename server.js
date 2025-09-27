const express = require("express");
let server = express();

server.get("/", (req, res) => {
    res.json("hello friends");
});

server.get("/health", (req, res) => {
    res.json("hyy... ur healthy");
}); 




server.get("/app", (request, response) => {
    response.sendFile("./app.html", { root: __dirname });
});

server.get("/shop1", (request, response) => {
  response.sendFile("./shop1.html", { root: __dirname });
});

server.get("/project", (request, response) => {
  response.sendFile("./project.html", { root: __dirname });
});


server.listen(3000);