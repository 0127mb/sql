import express from "express";
const router = express.Router();
import pool from "../config/db.js";

//get all users

router.get("/", async (req, res) => {
  const status = status();
  try {
    const allUsers = await pool.query("SELECT * FROM users");
    res.status(200).send({ messega: "Barcha userslar", users: allUsers.rows });
  } catch (err) {
    throw err;
  }
});git remote add origin https://github.com/0127mb/sql.git
git branch -M main
git push -u origin main

//get one user
router.get("/:id", async (req, res) => {
  const status = status();
  const { id } = req.params;
  try {
    const user = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
    if (!user) {
      res.send("user topilmadi");
      return;
    }
    res.status(200).send({ messege: "User topildi", user: user.rows[0] });
  } catch (err) {
    throw err;
  }
});
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  try {
    if (!name || !email) {
      return res.status(400).send("Name va email majburiy");
    } else if (email.indexOf("@") === -1) {
      return res.status(400).send("Email noto‘g‘ri");
    }

    const updatedUser = await pool.query(
      "UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *",
      [name, email, id]
    );

    if (updatedUser.rows.length === 0) {
      return res.status(404).send("User topilmadi");
    }

    res.status(200).send({
      message: "User yangilandi",
      user: updatedUser.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server xatosi");
  }
});
export default router;
