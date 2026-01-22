import express from "express";
import { MongoClient } from "mongodb";
import { handlControler, addUserForm, saveUser } from "./Controller/userController.js";

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");

const dbName = "school";
const URL = "mongodb://localhost:27017";
const client = new MongoClient(URL);

async function DBserver() {
  try {
    await client.connect();
    console.log("Mongo Connected");

    const db = client.db(dbName);

    // Routes
    app.get("/user", (req, res) => handlControler(req, res, db));
    app.get("/addUser", addUserForm);
    app.post("/addUser", (req, res) => saveUser(req, res, db));

    app.listen(port, () => {
      console.log(`Server running on ${port}`);
    });
  } catch (err) {
    console.log("DB Not connected", err);
  }
}

DBserver();
