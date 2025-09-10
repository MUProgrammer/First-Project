const express = require("express");
const app = express();

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.get("/", (req, res) => {
  // res.send(
  //   // {
  //   //   name:"Umar",
  //   //   age:21
  //   // },
  //   ["Apple","Mango","Grapes"]
  // );
  // 2
  // const users = [
  //   { id: 1, name: "Umar" },
  //   { id: 2, name: "Faisal" },
  // ];
  // res.json(users);
});
app.get("/contact", (req, res) => {
  res.render("contact");
});
app.get("/about", (req, res) => {
  res.send("<h1>About Page</h1>");
});
app.get("/gallery", (req, res) => {
  res.send("<h1>Gallery Page</h1>");
});

// nested route
app.get("/about/user", (req, res) => {
  res.send("<h1>User Page</h1>");
});
// use any keyword
app.get("/random.text", (req, res) => {
  res.send("<h1>Random  Page</h1>");
});
// use route with values
app.get("/user/:userId", (req, res) => {
  res.send(req.params);
});
// use route for multiple values
app.get("/user/:userId/book/:bookId", (req, res) => {
  // res.send(req.params)
  res.send("Book Id :" + req.params.bookId);
});
// use one route with 2 values
app.get("/user/:userId-:bookId", (req, res) => {
  res.send(req.params);
});
// use for search route
app.get("/search", (req, res) => {
  // res.send(req.query)
  const name = req.query.name;
  const age = req.query.age;
  res.send(`Search results for name: ${name}, Age : ${age} `);
});

// we use Request properties and methods

// app.post("/profile", (req, res) => {
//   res.send(req.body);
// });
app.get("/profile", (req, res) => {
  res.send(req.route);
});
app.get("/pro", (req, res) => {
  if (req.accepts("html")) {
    res.send("<h1>Hello Html</h1>");
  } else if (req.accepts("json")) {
    res.send({ message: "Hello Json" });
  } else if (req.accepts("xml")) {
    res.send("<message>Hello Xml</message>");
  } else {
    res.send("COntent type not support");
  }
});
