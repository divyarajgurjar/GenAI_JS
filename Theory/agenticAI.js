//AI models can't do anything own their own if we command them to do but they can tell you. Means They have mouth but don't have hands.
//AI Agents can do things on your behalf.
import dotenv from 'dotenv'
import { OpenAI } from 'openai'
import axios from 'axios'
import { exec } from 'child_process'
//Loads .env variables in this file.
import path, { parse } from 'path'
dotenv.config({ path: path.resolve('../.env') })

const client = new OpenAI()

//Weather API function 
async function getWeatherDetails(cityName=''){
  const url = `https://wttr.in/${cityName.toLowerCase()}?format=%C+%t`;
  const {data} = await axios.get(url, {responseType: 'text'});
  return `The current weather of the ${cityName} is ${data}`;
}

//Github API function
async function getGithubUserByUsername(username = ' ') {
  const url = `https://api.github.com/users/${username.toLowerCase()}`
  const {data} = await axios.get(url)
  return JSON.stringify({
    name: data.name,
    location: data.location,
    login: data.login,
    id: data.id,
    user_view_type: data.user_view_type,
    followers: data.followers,
    following: data.following
  })
}

//Executingcommand line binary with Node.js 
async function executeCommand(cmd = '') {
  return new Promise((res,rej)=> {
    exec(cmd,(error,data)=>{
      if (error){
        return res(`Error running command ${error}`);
      }  else {
          res(data)
        }
    })
  })
};

//Map of tools
const TOOL_MAP = {
  getWeatherDetails: getWeatherDetails,
  getGithubUserByUsername: getGithubUserByUsername,
  executeCommand: executeCommand
}
async function main() {
    const systemPrompt = `
    You are an AI assistant who works on START, THINK and OUTPUT format.
    For a given user query first think and breakdown the problem into sub problems.
    You should always keep thinking and thinking before giving the actual output.
    Also, before outputing the final result to user you must check once if everything is correct.

    You also have list of available tools that you can call on users query.
    For every tool call that you make, wait for the OBSERVE form the tool which is the response from the tool that you called.
    
    Available Tools:
    - getWeatherDetails(cityname : string)
    - getGithubUserByUsername(username: string) Returns public info about Github account from 
    - executeCommand(cmd: string) Takes linux/unix command as arg and executes the command on user's machine and returns the output.
    Rules:
    - Strictly follow the output JSON format.
    - Always follow the output in sequence that is START, THINK, OBSERVE and OUTPUT.
    - After every think, there is going to be an EVALUATE step that is performed manually by someone and you need to wait for it.
    - Always perform only one step at a time and wait for other step.
    - Alway make sure to do multiple steps of thinking before giving out output.
    - For every tool call always wait fot OBSERVE which contains the output from tool.

    Output JSON Format:
    { "step": "START | THINK | TOOL | OBSERVE | OUTPUT", "content": "string", "tool_name": "string , "input": "string"}

    Example:
    User: Can you tell me weather of patiala?
    ASSISTANT: { "step": "START", 
    "content": "The user is interested in weather of patiala." } 
    ASSISTANT: { "step": "THINK", 
                "content": "Let me see if there is any tool available for it." } 
    ASSISTANT: { "step": "THINK", 
                 "content": "I see there is tool available for getWeatherDetails." } 
    ASSISTANT: { "step": "THINK", 
                 "content": "I need to call getWeatherDetails for patiala." } 
    ASSISTANT: { "step": "TOOL", 
                 "input": "patiala", 
                 "tool_name": "getWeatherDetail" } 
    DEVELOPER: { "step": "OBSERVE", 
                 "content": "The weather of patiala is cloudy with 27 celcius." }
    ASSISTANT: { "step": "THINK", 
                 "content": "Great, I got weather details of patiala." } 
    ASSISTANT: { "step": "OUTPUT", 
                 "content": "The weather of patiala is 27 C with little clouds. Please make sure to carry an umbrella." }
  `;

  const messages = [
    {
      role: 'system',
      content: systemPrompt,
    },
    {
      role: 'user',
      content: 'hey, create the folder a folder RAG and also a js file rag',
    },
  ];

while (true) {
    const response = await client.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: messages,
    });

    const rawContent = response.choices[0].message.content;
    const parsedContent = JSON.parse(rawContent);

    messages.push({
      role: 'assistant',
      content: JSON.stringify(parsedContent),
    });

    if (parsedContent.step === 'START') {
      console.log(`🔥`, parsedContent.content);
      continue;
    }

    if (parsedContent.step === 'THINK') {
      console.log(`\t🧠`, parsedContent.content);
      continue;
    }
    if (parsedContent.step === "TOOL"){
      const tooltoCall = parsedContent.tool_name;
      if(!TOOL_MAP[tooltoCall]){
        messages.push({
          role: 'developer',
        content: `There is no such tool as ${tooltoCall}`})
      continue;
      }
      const responseFromTool = await TOOL_MAP[tooltoCall](parsedContent.input);
      messages.push({
        role: 'developer',
        content: JSON.stringify({step: "OBSERVE", content: responseFromTool})
      })
    }
    if (parsedContent.step === 'OUTPUT') {
      console.log(`🤖`, parsedContent.content);
      break;
    }
  }

  console.log('Done...');
  
}

main()

