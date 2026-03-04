const express = require("express");
const users = require("./sample.json");
const cors = require("cors");
const app = express();
app.use(express.json());
const port = 8000;
const fs = require("fs");
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  })
);
//display all users
app.get("/users", (req, res) => {
  return res.json(users);
});
//delete user details
app.delete("/users/:id", (req, res) => {
  let id = Number(req.params.id);
  let filteredusers = users.filter((user) => user.id !== id);
  fs.writeFile("./sample.json", JSON.stringify(filteredusers), (err, data) => {
    return res.json(filteredusers);
  });
});
//add new user
app.post("/users", (req, res) => {
  let { name, age, city } = req.body;
  if (!name || !age || !city) {
    res.status(400).send({ message: "All Fields Required" });
  }
  let id = Date.now();
  users.push({ id, name, age, city });
  fs.writeFile("./sample.json", JSON.stringify(users), (err, data) => {
    return res.json({ Message: "User Details added sucessfully" });
  });
});
//update

app.patch("/users/:id", (req, res) => {
  let id = Number(req.params.id);
  let { name, age, city } = req.body;
  if (!name || !age || !city) {
    res.status(400).send({ message: "All Fields Required" });
  }
  let index = users.findIndex((user) => user.id == id);
  users.splice(index, 1, { ...req.body });
  fs.writeFile("./sample.json", JSON.stringify(users), (err, data) => {
    return res.json({ Message: "User Details updated sucessfully" });
  });
});

app.listen(port, (err) => {
  console.log(`App is running in port ${port}`);
});
