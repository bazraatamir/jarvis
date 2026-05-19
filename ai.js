const OpenAI = require("openai");

const client = new OpenAI({
    apiKey:"",
    baseURL:"https://generativelanguage.googleapis.com/v1beta/openai/"
})


module.exports = client