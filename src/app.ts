import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import dotenv from "dotenv";

dotenv.config();

const openAIKey = process.env.OPENAI_API_KEY;

const llm = new ChatOpenAI({
  openAIApiKey: openAIKey,
  model: 'gpt-5-nano'
})
const tweetTemplate = 'Generate a promotional tweet for a product from this product description and include price {productDes} {price}'
const tweetPrompt = PromptTemplate.fromTemplate(tweetTemplate);
const tweetChain = tweetPrompt.pipe(llm);
const res = await tweetChain.invoke({ productDes: 'Self Tying Shoes', price: 200.22 });

console.log(res.content)
