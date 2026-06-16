const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://localhost:27017,localhost:27018,localhost:27019/notesApp?replicaSet=myReplicaSet"
);


const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


const Note = mongoose.model("Note", noteSchema);

app.post("/notes", async (req, res) => {
  const note = new Note(req.body);
  await note.save();
  res.send(note);
});


app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.send(notes);
});

app.put("/notes/:id", async (req, res) => {
  const updated = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.send(updated);
});

app.delete("/notes/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.send({ message: "Deleted" });
});

//  Status for dashboard
app.get("/status", async (req, res) => {
  const admin = mongoose.connection.db.admin();
  const status = await admin.command({ replSetGetStatus: 1 });
  res.send(status);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});