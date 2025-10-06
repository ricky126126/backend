require("dotenv").config();
const express = require("express");
const connection = require("./src/db/db");
const notemodel = require("./src/models/notemodel");

const app = express();

connection();

app.use(express.json());

app.post("/notes", async (req, res) => {
  const { title, content } = req.body;

  console.log(title, content);

  await notemodel.create({
    title,
    content,
  });

  res.json({
    message: "note successfully created",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await notemodel.find();

  res.json({
    message: "done",
    notes,
  });
});

app.delete("/notes/:idx", async (req, res) => {
  const indexid = req.params.idx;

  await notemodel.findOneAndDelete({
    _id: indexid,
  });

  res.json({
    message: "done",
  });
});

app.patch("/notes/:idx", async (req, res) => {
  const noteid = req.params.idx;

  const { title, content } = req.body;

  await notemodel.findOneAndUpdate(
    {
      _id: noteid,
    },
    {
      title: title,
      content: content,
    }
  );

  res.json({
    message: "done",
  });
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
