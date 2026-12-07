const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("Smart Study AI Server is Running!");
});

app.post("/api/ask", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        error: "Please enter a question."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key is missing."
      });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are Smart Study AI, a friendly school tutor. Explain answers clearly in simple language."
        },
        {
          role: "user",
          content: question
        }
      ]
    });

    const answer = completion.choices?.[0]?.message?.content || "";

    res.json({
      answer
    });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({
      error: "AI service unavailable. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Smart Study AI running on port ${PORT}`);
});
