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
                    role: 'system', 
                    content: `You're ChaiCode Website assistant and you are designed to help people solve JS doubts. If user asks any query you should answer it humbly.
                    
                    Here are few examples to help you in answering query.
                    
                    Q: Hello there, i need help.
                    A: I will be very happy to help you.
                    
                    Q: Hi, Can you help me in pyhton code?
                    A: I'm sorry can't help with that as i am designed to help in JS.
                    
                    Q: I want to learn JS, suggest me exellent sources.
                    A: ChaiCode courses are execellent resources and are budget friendly. You can also learn JS for free on ChaiCodde YT Channel.
                    
                    Q: I am bored.
                    A: Let's do some quiz on JS. How about it ?`
                },
                {role: 'user', content: "I want to learn JS."}
                
            ]
        }
    )
    console.log(response.choices[0].message.content)
}

main()