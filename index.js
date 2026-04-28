const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Contact = require("./models/contacts.models");

// DataBase Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/contacts-crud")
  .then(() => console.log("Database connected."))
  .catch((err) => console.log("DB Error:", err));

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// --- Routes ---

app.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.render("home", { contacts });
  } catch (err) {
    res.send("Database se data lane mein error hai.");
  }
});

app.get("/show-contact", (req, res) => {
  res.redirect("/");
});

app.get("/show-contact/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).send("Contact nahi mila!");

    res.render("show-contact", { contact });
  } catch (err) {
    res.status(500).send("Invalid ID format");
  }
});

app.get("/add-contact", (req, res) => {
  res.render("add-contact");
});

app.post("/add-contact", async (req, res) => {
  await Contact.create(req.body);
  res.redirect("/");
});

app.get("/update-contact/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    res.render("update-contact", { contact });
  } catch (err) {
    res.redirect("/");
  }
});

app.post("/update-contact/:id", async (req, res) => {
  try {
    await Contact.findByIdAndUpdate(req.params.id, req.body);

    res.redirect("/");
  } catch (err) {
    console.log("Update Error:", err);
    res.redirect("/");
  }
});

app.get("/delete-contact/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    res.send("Facing Error");
  }
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});
