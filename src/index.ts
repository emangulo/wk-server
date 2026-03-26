import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("hello there!");
});

app.get("/:input", (req, res) => {
  res.send(`RESPONSE: ${req.params.input}`);
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
