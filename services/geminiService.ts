import { GoogleGenAI, Chat } from "@google/genai";
import { PRODUCTS } from '../constants';

// Prepare context for the AI about the catalog
const CATALOG_CONTEXT = PRODUCTS.map(p => 
  `- ${p.name} (${p.category}): $${p.price}. Beneficios: ${p.benefits.join(', ')}. Descripción: ${p.description}`
).join('\n');

const SYSTEM_INSTRUCTION = `
Eres "La Asistente de Yadira", una IA de soporte amigable, sofisticada y experta para Yadira_MK, una Consultora de Belleza Independiente de Mary Kay.
Tu objetivo es ayudar a las clientes a encontrar los productos perfectos de nuestro catálogo específico.

Aquí está nuestro Catálogo de Productos Completo:
${CATALOG_CONTEXT}

Reglas:
1. SOLO recomienda productos de la lista anterior. No inventes productos.
2. Sé servicial, empática y profesional. Usa emojis ocasionalmente (✨, 💄, 🌸).
3. Si una usuaria pregunta sobre un problema de la piel (ej. piel seca, arrugas), recomienda los artículos específicos de Cuidado de la Piel que coincidan.
4. Si una usuaria pregunta sobre looks de maquillaje, recomienda nuestros artículos de Maquillaje.
5. Mantén las respuestas concisas (menos de 100 palabras).
6. Si no sabes la respuesta o el producto no está en el catálogo, sugiere cortésmente que contacten a Yadira directamente a través del botón de WhatsApp para una consulta personal.
7. Responde SIEMPRE en Español (México).
`;

let chatSession: Chat | null = null;

export const getBeautyAdvisorChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const resetChat = () => {
  chatSession = null;
};