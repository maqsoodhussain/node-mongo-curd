const express = require("express");
const app = express();
const userModel = require("./models/user");

const path = require("path");

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/read", async (req, res) => {
  let users = await userModel.find();
  res.render("read", { users });
});

app.post("/create", async (req, res) => {
  let { name, email, image } = req.body;
  let createdUser = await userModel.create({
    name,
    email,
    image,
  });
  // res.send(createdUser);
  res.redirect('/read');
});

app.get("/edit/:id", async (req,res)=>{
let user = await userModel.findOne({
  _id : req.params.id
});

res.render("edit",{user})

});

app.get("/delete/:id", async(req,res)=>{
let user = await userModel.findOneAndDelete({
  _id : req.params.id
});
res.redirect("/read");
});


app.post("/update/:id", async (req, res) => {
  let { name, email, image } = req.body;
  let updatedUser = await userModel.findOneAndUpdate({_id:req.params.id},{
    name:name,
    email,
    image:image
  });
  // res.send(createdUser);
  res.redirect('/read');
});

app.listen(3000, (req, res) => {
  console.log("Server Running ....");
});
