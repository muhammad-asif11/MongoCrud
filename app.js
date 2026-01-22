import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const dbName = "school";
const URL = "mongodb://localhost:27017";
const client = new MongoClient(URL);

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
async function startServer() {
  try {
    await client.connect();
    console.log("MongoDB connected");
    const db = client.db(dbName);

    app.get("/schoolInfo", async (req, resp) => {
      const collection = db.collection("students");
      const result = await collection.find().toArray();
      resp.render("schoolInfo", { result });
    });
    app.get("/userInfo", (req, resp) => {
      resp.render("addUser");
    });
    app.post("/addUser", async (req, resp) => {
      console.log(req.body);
      const collection = db.collection("students");
      const result = await collection.insertOne(req.body);
      resp.send("Data save");
    });
    app.post("/submit-api-data", async (req, resp) => {
      const { name, email, age } = req.body;
      console.log(req.body);
      if (!name || !email || !age) {
        resp.send({ message: "operation fail", success: false });
      }
      const collection = db.collection("students");
      const result = await collection.insertOne(req.body);
      resp.send({ message: result });
    });

    app.delete("/delete/:id", async (req, resp) => {
      console.log(req.params.id);
      const collection = db.collection("students");
      const result = await collection.deleteOne({
        _id: new ObjectId(req.params.id),
      });
      if (result) {
        resp.send({
          message: "Record deleted",
          success: true,
        });
      } else {
        resp.send({
          message: "Record Not Deleted",
          success: false,
        });
      }
    });
    app.get("/schoolInfo/delete/:id", async (req, resp) => {
      console.log(req.params.id);
      const collection = db.collection("students");
      const result = await collection.deleteOne({
        _id: new ObjectId(req.params.id),
      });
      if (result) {
        resp.send("<h1>Record Deleted successfull<h1/>");
      } else {
        resp.send("<h1>Record Deleted successfull<h1/>");
      }
    });
    // Get user info from db in form
    app.get("/schoolInfo/userInfo/:id", async (req, resp) => {
      const id = req.params.id;
      console.log(id);
      const collection = db.collection("students");
      const result = await collection.findOne({
        _id: new ObjectId(req.params.id),
      });
      resp.render("updateStudent", { result });
    });
    // Update data in db
    app.post("/userInfo/update/:id", async (req, resp) => {
      console.log(req.params.id);
      const collection = db.collection("students");
      const filter = { _id: new ObjectId(req.params.id) };
      const update = { $set: req.body };
      const result = await collection.updateOne(filter, update);
      if (result) {
        resp.send("data update");
      } else {
        resp.send("data not update");
      }
    });
    app.listen(port);
  } catch (error) {
    console.error("Database connection failed", error);
  }
}

startServer();
