import axios from 'axios';

interface OllamaGenerateResponse {
  response: string;
}

const ollamaClient = axios.create({
  baseURL: import.meta.env.VITE_OLLAMA_URL || 'http://localhost:11434',
  timeout: 60000,
});

export async function generateWithLlm(prompt: string) {
  const response = await ollamaClient.post<OllamaGenerateResponse>('/api/generate', {
    model: import.meta.env.VITE_OLLAMA_MODEL || 'llama3',
    prompt,
    stream: false,
  });

  return response.data.response?.trim() ?? '';
}
