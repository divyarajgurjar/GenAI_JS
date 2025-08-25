import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import OpenAI  from "openai";
import 'dotenv/config' 
const client = new OpenAI
 async function chat() {
    const userQuery = 'Can you tell content inside document?';
    const embeddings = new OpenAIEmbeddings({model: "text-embedding-3-large"});

    const vectorStore = await QdrantVectorStore.fromExistingCollection(
        embeddings, {
            url: 'http://localhost:6333',
            collectionName: 'MINI-file'
        }
    )
//Vector Searcher 
  const vectorSearcher =  vectorStore.asRetriever({
        k: 3,//Kitne relevent chucks leke aau
    })
    const releventChunks = await vectorSearcher.invoke(userQuery);
    const systemPrompt = `You are an AI assistant who helps resolving user query based on the context available to you from a PD file with the content and page number. 
    Only answer based on the available context from the file only.
    Context: ${JSON.stringify(releventChunks)}`
    const response = await client.chat.completions.create({
        model: 'gpt-4.1',
        messages: [
            {role: 'system', content: systemPrompt},
            {role:'user', content: userQuery}
        ]
    })
    console.log(`> ${response.choices[0].message.content}`)
 }

 chat()