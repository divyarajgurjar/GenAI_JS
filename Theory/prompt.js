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
                {
                    role: 'user',
                    content: "How are you?"
                }
            ]
        }
    )
    console.log(response.choices[0].message.content)
}

main()