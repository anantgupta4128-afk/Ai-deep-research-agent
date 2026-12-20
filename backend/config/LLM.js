import dotenv from "dotenv"
dotenv.config({
    path:"./.env"
})
import { ChatGoogle } from "@langchain/google";

 const llm = new ChatGoogle({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-3.5-flash-lite",
});

export default llm;