import OpenAI from "openai";

const openai = new OpenAI();

const response = await openai.responses.create({
  model: "gpt-5-nano",
  input: "Write a one-sentence bedtime story about unicorn."
});

console.log(response.output_text);