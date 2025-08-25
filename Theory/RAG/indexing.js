import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";

import dotenv from 'dotenv/config'


async function init(params) {
    const pdfFilePath = './mini.pdf';
    const loader = new PDFLoader(pdfFilePath);

    // page by page load PDFFile
    const docs = await loader.load(); //Page load ho gaye
    //Ready the client that is OpenAI model
    const embeddings = new OpenAIEmbeddings({model: "text-embedding-3-large"});

    const VectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
        url: 'http://localhost:6333',
        collectionName: 'MINI-file'
    });

    console.log('Indexing your file done...')
}

init()