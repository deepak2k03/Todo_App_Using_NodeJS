import express from "express";
import path from "path";
import { MongoClient, ObjectId } from "mongodb";

const app = express();
app.set("view engine", "ejs");
path.resolve("public");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

const dbname = "todoapp";
const collectionName = "todo";
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

const connection = async () => {
  const connect = await client.connect(); //to establish connection with mongodb server
  return await connect.db(dbname); // to acess the database whose name is todoapp
  //here returning the database object because we need to perform operations on the database in other functions and routes
};

app.get("/", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.find().toArray();
  res.render("list", { result });
});

app.get("/add", (req, res) => {
  res.render("add");
});

app.post("/add", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.insertOne(req.body);
  if (result) {
    res.redirect("/");
  } else {
    res.redirect("/add");
  }
});

app.get("/delete/:id", async (req, resp) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.deleteOne({
    _id: new ObjectId(req.params.id),
  });

  if (result) {
    resp.redirect("/");
  } else {
    resp.redirect("some error");
  }
});

//thr route below is to populate data for updation
app.get("/update/:id", async (req, resp) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const result = await collection.findOne({ _id: new ObjectId(req.params.id) });

  if (result) {
    resp.render("update", { result });
  } else {
    resp.redirect("some error");
  }
});

app.post("/update/:id", async (req, resp) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const filter = { _id: new ObjectId(req.params.id) };
  const updateData = {
    $set: { title: req.body.title, description: req.body.description },
  };
  const result = await collection.updateOne(filter, updateData);
  if (result) {
    resp.redirect("/");
  } else {
    resp.send("some error");
  }
});

app.post("/multi-delete", async (req, resp) => {
  const db = await connection();
  const collection = db.collection(collectionName);

  let selectedTask = undefined;
  if (Array.isArray(req.body.selectedTask)) {
    selectedTask = req.body.selectedTask.map((id) => new ObjectId(id));
  } else {
    selectedTask = [new ObjectId(req.body.selectedTask)];
  }
  const result = await collection.deleteMany({ _id: { $in: selectedTask } });
  if (result) {
    resp.redirect("/");
  } else {
    resp.send("some error");
  }
});

app.listen(3000);
console.log("Server is running on http://localhost:3000");
