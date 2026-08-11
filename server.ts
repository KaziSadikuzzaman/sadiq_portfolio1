import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Project Consultant endpoint using Gemini
  app.post("/api/consultant", async (req, res) => {
    try {
      const { projectType, budget, timeline, description } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          recommendation: `Based on your request for a ${projectType || 'Full-Stack'} project, Kazi Sadikuzzaman recommends a modular architecture with modern frontend and scalable backend. Feel free to reach out directly via WhatsApp (+8801906812017) or Email (devsadiq84@gmail.com) for a detailed proposal!`,
          techStack: ["React / TypeScript", "Node.js / Express", "Tailwind CSS", "REST API / GraphQL", "PostgreSQL / MongoDB"],
          estimatedTimeline: timeline || "2-4 weeks",
          keyConsiderations: [
            "Performance optimization and lighthouse 95+ score",
            "Responsive layout across desktop, tablet, and mobile",
            "Secure authentication and data handling",
            "SEO optimization & web vitals"
          ]
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the AI Project Advisor for Kazi Sadikuzzaman, a Senior Full-Stack Engineer specializing in React, Node.js, PHP, WordPress, Tailwind CSS, REST APIs, and scalable cloud architecture.
A prospective client wants to initialize a project with these details:
- Project Type: ${projectType || 'Web Application'}
- Budget Range: ${budget || 'Not specified'}
- Desired Timeline: ${timeline || 'Flexible'}
- Requirements Description: ${description || 'Not provided'}

Provide a structured, encouraging, professional project initial scope & technology recommendation.
Return your response as JSON with the following schema:
{
  "recommendation": "string summary paragraph spoken as Kazi Sadikuzzaman's AI representative",
  "techStack": ["array", "of", "recommended", "technologies"],
  "estimatedTimeline": "string proposed timeframe",
  "keyConsiderations": ["array", "of", "4", "technical", "priorities"]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } else {
        throw new Error("No response from Gemini API");
      }
    } catch (error: any) {
      console.error("Consultant API Error:", error);
      res.json({
        recommendation: `Thank you for sharing your project details! Kazi Sadikuzzaman will review your ${req.body?.projectType || 'Full-Stack'} requirements and engineer a custom solution optimized for performance and conversion.`,
        techStack: ["React / Vite", "Node.js", "Tailwind CSS", "Database Integration"],
        estimatedTimeline: req.body?.timeline || "2-3 weeks",
        keyConsiderations: [
          "Scalable code architecture & TypeScript safety",
          "Fast loading speed & responsive design",
          "Clean RESTful API implementation",
          "Comprehensive documentation"
        ]
      });
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log("Contact form submission received:", { name, email, subject, message });
    return res.json({
      success: true,
      message: "Thank you for getting in touch! Kazi will respond to your inquiry shortly."
    });
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
