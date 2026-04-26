// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let queries = []; // simple in-memory DB

// ➡ Farmer submits query
app.post("/submit", (req, res) => {
  const { farmerId, text } = req.body;
  const newQuery = {
    id: Date.now(),
    farmerId,
    text,
    answer: null,
    status: "pending"
  };
  queries.push(newQuery);
  res.json({ message: "Query submitted", query: newQuery });
});

// ➡ Expert fetches all pending queries
app.get("/queries", (req, res) => {
  res.json(queries.filter(q => q.status === "pending"));
});

// ➡ Expert answers a query
app.post("/answer", (req, res) => {
  const { id, answer } = req.body;
  const query = queries.find(q => q.id === id);
  if (query) {
    query.answer = answer;
    query.status = "resolved";
    res.json({ message: "Answer saved", query });
  } else {
    res.status(404).json({ message: "Query not found" });
  }
});

// ➡ Farmer fetches their queries (answered + pending)
app.get("/farmer/:farmerId", (req, res) => {
  const { farmerId } = req.params;
  res.json(queries.filter(q => q.farmerId == farmerId));
});

app.listen(5000, () => console.log("✅ Server running at http://localhost:5000"));
