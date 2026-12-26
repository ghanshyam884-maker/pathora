const KEY = import.meta.env.VITE_GROQ_API_KEY;
const MODEL = import.meta.env.VITE_GROQ_MODEL || 'llama-3.3-70b-versatile';
export async function askGroq(messages, system = 'You are Pathora, a thoughtful and practical education and career guidance assistant. Be specific, encouraging but realistic. Never invent student achievements or claim certainty about career outcomes. Use concise headings and actionable steps.', options = {}) {
  if (!KEY || KEY === 'your_groq_api_key_here') throw new Error('Add your Groq API key to the .env file, then restart the development server.');
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${KEY}`},body:JSON.stringify({model:MODEL,temperature:0.55,max_tokens:options.maxTokens || 3000,messages:[{role:'system',content:system},...messages]})});
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || `Groq request failed (${response.status}).`);
  return data.choices?.[0]?.message?.content || 'I could not generate a response. Please try again.';
}
export const parseJson = text => { const clean=text.replace(/```json|```/g,'').trim(); const start=clean.indexOf('{'); const end=clean.lastIndexOf('}'); if(start<0||end<0) throw new Error('The AI response was not valid JSON. Please generate again.'); return JSON.parse(clean.slice(start,end+1)); };
