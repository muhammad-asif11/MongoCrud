import { userList } from "../Module/userModle.js";

export const handlControler = async (req, resp) => {
  const users = await db.collection("students").find().toArray();

  const userData = userList();
  console.log(userData);
  resp.render("user", { users: userData });
};
export function addUserForm(req, resp) {
  resp.render("addUser");
}

export const saveUser = async (req, resp, db) => {
  const { name, email, age } = req.body;
  await db.collection("students").insertOne({
    name,
    email,
    age: Number(age),
  });
  resp.redirect("/user");
};
