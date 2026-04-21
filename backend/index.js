const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const short = require("shortid");
const URL = require("./url.js");  // renamed to avoid clash with built-in URL

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/url-shortener")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// POST - create short URL
app.post("/shorten", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) return res.status(400).json({ msg: "URL required" });

    const shortId = short();
    await URL.create({ 
      shortId,
      redirectURL: url 
    });

    res.json({ shortUrl: `http://localhost:5000/${shortId}` });

  } catch (error) {
    console.error(error);  // ← this will show the real error in terminal
    res.status(500).json({ error: "Server error" });
  }
});

// GET - redirect to original URL
app.get("/:shortId", async (req, res) => {
  try {
    const entry = await URL.findOneAndUpdate(
      { shortId: req.params.shortId },
      {$inc:{ clicks : 1}},
      { new: true }
    );

    if (!entry) return res.status(404).json({ msg: "Not found" });

    res.redirect(entry.redirectURL);

  }
   catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(5000, () => console.log("Server started at port 5000"));