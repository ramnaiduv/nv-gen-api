import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export async function summarizeText(text: string): Promise<string> {
  try {
    const response = await axios.post(
      OPENAI_API_URL,
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a news summarizer that converts articles into short video scripts in a neutral, concise tone.',
          },
          {
            role: 'user',
            content: `Summarize the following news content into a short script for a 30-second video:\n\n${text}`,
          },
        ],
        max_tokens: 300,
        temperature: 0.5,
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const summary = response.data.choices[0].message.content.trim();
    return summary;
  } catch (error) {
    console.error('OpenAI summarization error:', error);
    return 'Summary unavailable.';
  }
}
