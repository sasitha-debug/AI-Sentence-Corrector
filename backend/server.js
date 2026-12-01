
const express = require("express");
const path = require("path");
const { rateLimit } = require("express-rate-limit");

// Load environment variables from project root
require("dotenv").config({
    path: path.join(__dirname, "../.env")
});

const app = express();

// Verify API key without displaying its value
console.log(
    "OpenRouter API key loaded:",
    Boolean(process.env.OPENROUTER_API_KEY)
);

// Parse JSON requests
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Rate limiter for sentence correction
const correctLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many correction requests. Please try again after 15 minutes."
    }
});

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SentenceAI API is working!"
    });
});

// AI sentence correction API
app.post("/api/correct", correctLimiter, async (req, res) => {
    const { sentence } = req.body || {};

    // Validate input
    if (typeof sentence !== "string" || !sentence.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please enter a sentence."
        });
    }

    if (sentence.length > 3000) {
        return res.status(400).json({
            success: false,
            message: "Sentence cannot exceed 3000 characters."
        });
    }

    // Check API key availability
    if (!process.env.OPENROUTER_API_KEY) {
        return res.status(500).json({
            success: false,
            message: "AI service configuration is missing."
        });
    }

    try {
        // Send sentence to OpenRouter
        const aiResponse = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openrouter/free",
                    messages: [
                        {
                            role: "system",
                            content:
                                "You are an expert English grammar and writing corrector. Correct grammar, spelling, punctuation and capitalization. Improve clarity when necessary while preserving the original meaning. Keep the original language if it is not English. Return only the corrected sentence without explanations or quotation marks."
                        },
                        {
                            role: "user",
                            content: sentence
                        }
                    ]
                })
            }
        );

        const aiData = await aiResponse.json();

        // Handle OpenRouter errors
        if (!aiResponse.ok) {
            console.error(
                "OpenRouter error status:",
                aiResponse.status
            );

            return res.status(502).json({
                success: false,
                message: "AI service is temporarily unavailable. Please try again."
            });
        }

        // Extract corrected sentence
        const correctedSentence =
            aiData.choices?.[0]?.message?.content?.trim();

        if (!correctedSentence) {
            return res.status(502).json({
                success: false,
                message: "AI did not return a correction. Please try again."
            });
        }

        // Send corrected sentence to frontend
        return res.status(200).json({
            success: true,
            originalSentence: sentence,
            correctedSentence: correctedSentence
        });

    } catch (error) {
        console.error("AI request failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again later."
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`SentenceAI server running on port ${PORT}`);
});
