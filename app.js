const express = require("express")
const  app = express()
const client = require("./ai.js")

// console.log(client.responses)

app.use(express.json())

app.post("/chat/stream",async(req,res)=>{

    res.setHeader('Content-Type',  'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection',    'keep-alive');
    

    const stream =await client.chat.completions.create({
        model :  "gemini-2.5-flash",
        messages:[
            {
                role:"user",
                content :req.body.message
            }
        ],
        stream:true

    })

    for await ( const chunk of stream){
        const text = chunk.choices[0]?.delta?.content || "";
        console.log(text)
        if(text){
            res.send({type:"chunck",text})
        }
    }
    res.end()
    // for await (const chunk of stream) {
    //   const text = chunk.choices[0]?.delta?.content || "";
    //   if (text) send({ type: "chunk", text });
    // }

    // send({ type: "done" });
    // res.end();


    
})

app.listen(3000)