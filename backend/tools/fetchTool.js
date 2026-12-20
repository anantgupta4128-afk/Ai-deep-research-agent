import { tool } from "@langchain/core/tools";
import client from "../config/ateve.js";
import z from "zod";
const fetchTool = tool(
    async ({url})=>{
        const response = await client.fetch({
            url
        });
        console.log(response)
        return response    

    },
    {
        name:"fetch_search",
        description:"Fetch the extract content from a sepecific url to retrieve detailed information from web pages , articals, and documentation.",
        schema:z.object({
            url:z.string().describe("fetch url")
        })
    }
)

export default fetchTool;