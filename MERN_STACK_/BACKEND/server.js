const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Contact = require("./models/Contact");
require("dotenv").config();




const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Atlas connected"))
    .catch(err => console.log(err));


app.post("/contacts", async (req, res) => {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Contact saved successfully" });
});
app.get("/contacts", async (req, res) => {
    const contacts = await Contact.find();
    res.json(contacts);
});
app.delete("/contacts/:id", async (req, res) => {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Contact deleted" });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running"));

