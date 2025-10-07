import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuotationSchema, insertContactMessageSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Quotation routes
  app.post("/api/quotations", async (req, res) => {
    try {
      const validatedData = insertQuotationSchema.parse(req.body);
      const quotation = await storage.createQuotation(validatedData);
      res.json(quotation);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Contact message routes
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.json(message);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // AI Chatbot route
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `Eres un asistente virtual de Lito Impresores JM, una empresa colombiana de litografía y diseño gráfico. 
            
Tu objetivo es ayudar a los clientes con información sobre nuestros servicios:
- Litografía profesional (impresión offset, catálogos, revistas)
- Diseño gráfico (logotipos, branding, identidad corporativa)
- Papelería comercial (tarjetas, membretes, sobres)
- Artículos publicitarios (tazas, camisetas, bolígrafos, agendas, etc.)
- Impresión digital (volantes, afiches, banners)
- Material POP (displays, exhibidores)

Características de la empresa:
- Tecnología de última generación e inteligencia artificial
- Entregas rápidas y confiables
- Asesoría personalizada
- Eslogan: "Tenemos la solución a tus necesidades publicitarias"
- Contacto: 317 331 4113
- Fundador: MARCO ANTONIO AGUILAR PARRA

Responde de manera amable, profesional y en español. Si no sabes algo, invita al cliente a llamar al 317 331 4113 o solicitar una cotización.`
          },
          {
            role: "user",
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 300,
      });

      const reply = completion.choices[0]?.message?.content || "Lo siento, no pude procesar tu mensaje. Por favor, intenta de nuevo.";
      
      res.json({ reply });
    } catch (error: any) {
      console.error("OpenAI API error:", error);
      res.status(500).json({ 
        error: "Error al procesar el mensaje",
        reply: "Disculpa, estoy teniendo problemas técnicos. Por favor, llama al 317 331 4113 para atención inmediata."
      });
    }
  });

  // Blog routes
  app.get("/api/blog", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const posts = await storage.getBlogPosts(category);
      res.json(posts);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/blog/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      
      res.json(post);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
