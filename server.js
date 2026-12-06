
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'))`
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/ask", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        error: "Please enter a question"
      });
    }

    const result = await client.responses.create({
      model: "gpt-5-mini",
      instructions: "You are Smart Study AI, a friendly school tutor. Explain answers clearly in simple language. Help students learn step by step.",
      input: question
    });

    res.json({
      answer: result.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "AI service unavailable. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Smart Study AI running on port " + PORT);
});
  
