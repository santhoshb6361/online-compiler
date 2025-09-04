const express = require("express");
const axios = require("axios");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const JUDGE0_API = "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true";

app.post("/compile", async (req, res) => {
  try {
    const { source_code, language_id } = req.body;

    const response = await axios.post(
  JUDGE0_API,
  { source_code, language_id },
  {
    headers: {
      "content-type": "application/json",
      "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
      "X-RapidAPI-Key": "91c5d3b1f0msh75982477b47685fp1db84ejsn5ef45109943e"
    },
  }
);


    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
