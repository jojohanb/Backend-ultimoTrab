import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = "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";

app.post("/api/chat", async (req, res) => {
  const pergunta = req.body.pergunta;

  try {
    const resposta = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        input: [
          { role: "system", content: "Você é um atendente virtual de uma adega." },
          { role: "user", content: pergunta }
        ]
      })
    });

    const data = await resposta.json();
    console.log("Resposta da OpenAI:", data);

    // 🔥 Aqui é onde pegamos o texto correto da resposta
    const textoResposta =
      data.output?.[0]?.content?.[0]?.text ?? "A IA não respondeu.";

    res.json({ resposta: textoResposta });

  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao conectar à IA" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
