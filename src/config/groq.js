require("dotenv").config();

const Groq = require("groq-sdk");

const groq = process.env.GROQ_API_KEY
  ? new Groq({
      apiKey: process.env.GROQ_API_KEY,
    })
  : null;

module.exports = groq;