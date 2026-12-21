import express from "express"
import dotenv from "dotenv"
import llm from "./config/LLM.js"
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import graph from "./graph.js";
import cors from "cors"; // require use karte ho to: const cors = require("cors");




dotenv.config({
    path:"./.env"
})

const app = express()
app.use(express.json())
app.use(cors({ origin: "https://ai-deep-research-agent-1-rj0p.onrender.com" }));

app.post("/chat",async(req,res)=>{
    const {prompt} = req.body;
    const Airesponse = await graph.invoke({ messages: [{ role: "user", content: prompt }] });

     return res.status(201).json({response:Airesponse.messages[Airesponse.messages.length-1]?.content})
    
})


app.listen(process.env.PORT || 3000,()=>{
    console.log(`server is running on port ${process.env.PORT || 3000}`)
})