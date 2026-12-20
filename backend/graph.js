import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import llm from "./config/LLM.js";
import {ToolNode} from "@langchain/langgraph/prebuilt"
import webSreachTool from "./tools/webSearchtool.js";
import fetchTool from "./tools/fetchTool.js";

const tools = [webSreachTool,fetchTool]
const llmWithTools = llm.bindTools(tools)
const llmRes = async(state)=>{
    //console.log(state)
    const response = await llmWithTools.invoke(state.messages)
    return {messages:[response]}

}

const toolNode = new ToolNode(tools)

const shouldContinue =async (state)=>{
    const lastMessage = state.messages[state.messages.length-1]
    if(lastMessage.tool_calls.length>0){
        return "toolNode"

    }else{
        return "__end__"
    }

}
const graph = new StateGraph(MessagesAnnotation)
.addNode("llm",llmRes)
.addEdge("__start__","llm")
.addNode("toolNode",toolNode)
.addConditionalEdges("llm",shouldContinue)
.addEdge("toolNode","llm")
.compile()


export default graph;