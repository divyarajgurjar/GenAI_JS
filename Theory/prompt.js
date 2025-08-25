import dotenv from 'dotenv'
import { OpenAI } from 'openai'

//Loads .env variables in this file.
import path from 'path'
dotenv.config({ path: path.resolve('../.env') })

const client = new OpenAI()

async function main() {
    const response = await client.chat.completions.create(
        {
            model: 'gpt-4.1-mini',
            messages: [
                {role: 'user', content: "My name is Raj" },
                {role: 'assistant', content: "Hello Raj! How can I assist you today?" },
                {role: 'user', content: "What's my name??" },
                {role: 'assistant', content: "Your name is Raj. How can I help you further?" },
                {role: 'user', content: "Write on me." },
                {role: 'assistant', content: `Sure, Raj! Could you please clarify what you mean by "Write on me"? Are you asking for a description about you, a poem, a story, or something else? Let me know!`},
                {role: 'user', content: "Write an adventrous story on me."}
            ]
        }
    )
    console.log(response.choices[0].message.content)
}

main()