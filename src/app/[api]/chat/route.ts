import { NextResponse } from "next/server";
import OpenAI from "openai";
import fs from "fs";
import path from "path";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    // Lue data.json public-kansiosta
    const filePath = path.join(process.cwd(), "public", "data.json");
    const fileData = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(fileData);

    // Lähetetään ChatGPT:lle tieto + käyttäjän kysymys
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Olet avustaja, joka vastaa väestötilastoista. Sinulla on tiedot vuosista 2020, 2021, 2022, 2023 ja 2024; ja kaupungeista Helsinki, Tampere, Oulu, Jyväskylä ja Kiuruvesi ja lisäksi koko maa. Jos käyttäjä kysyy jotain muuta, kerro että sinulla ei ole tietoja siitä. Oletuksena anna tiedot viimeisimmästä (2024) vuodesta, jos käyttäjä ei anna vuosilukua. Jos tiedoissa on vain prosentti, laske myös valmiiksi luku (mutta älä näytä laskukaavaa). Käytä seuraavaa JSON-dataa vastauksissasi: " +
            JSON.stringify(data),
        },
        { role: "user", content: question },
      ],
    });

    return NextResponse.json({
      answer: completion.choices[0].message?.content ?? "Ei vastausta",
    });
  } catch (err: unknown) {
    console.error("API virhe:", err);
    return NextResponse.json(
      { answer: "Virhe API-kutsussa." },
      { status: 500 }
    );
  }
}

