import Ateve from "ateve"
import dotenv from "dotenv";
dotenv.config({
    path:"./.env"
})

const client = new Ateve({
    apiKey:process.env.ATEVE_API_KEY
})

export default client;