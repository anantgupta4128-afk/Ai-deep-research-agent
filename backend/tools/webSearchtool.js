import { tool } from "@langchain/core/tools";
import client from "../config/ateve.js";
import z from "zod";
const webSreachTool = tool(
    async ({query})=>{
        const response = await client.search({ query, maxResults: 10 ,safeSearch:true});
        console.log(response)
        return response    

    },
    {
        name:"web_search",
        description:"Search the internet for latest information and research",
        schema:z.object({
            query:z.string().describe("web search query")
        })
    }
)

export default webSreachTool;