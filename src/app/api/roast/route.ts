import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // 1. Get Screenshot from Microlink
    const microlinkUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false`;
    const microlinkRes = await fetch(microlinkUrl);
    
    if (!microlinkRes.ok) {
      return NextResponse.json({ error: "Failed to capture screenshot." }, { status: 500 });
    }

    const microlinkData = await microlinkRes.json();
    const screenshotUrl = microlinkData?.data?.screenshot?.url;

    if (!screenshotUrl) {
      return NextResponse.json({ error: "Could not generate screenshot." }, { status: 500 });
    }

    // 2. Fetch the actual image to pass as base64 to Gemini
    const imageRes = await fetch(screenshotUrl);
    const imageArrayBuffer = await imageRes.arrayBuffer();
    const base64Image = Buffer.from(imageArrayBuffer).toString("base64");

    // 3. Ask Gemini to Roast it
    const prompt = `
      You are a brutally honest, hilarious, and expert UI/UX designer. I am going to give you a screenshot of a website.
      I want you to completely roast it. Be merciless, funny, but also accurate. 
      After the roast, give me real, actionable advice on how to improve it.

      Return ONLY a raw JSON object (do not wrap in markdown tags like \`\`\`json) with the following schema:
      {
        "roastRating": <number from 1 to 10, where 1 is absolute garbage and 10 is perfect>,
        "brutalRoast": "<string, 2-3 paragraphs of harsh but funny critique>",
        "actionableAdvice": [
          "<string, actionable tip 1>",
          "<string, actionable tip 2>",
          "<string, actionable tip 3>"
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Image,
                mimeType: "image/jpeg",
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      }
    });

    const aiText = response.text || "{}";
    
    // Attempt to parse JSON safely
    let resultData;
    try {
      resultData = JSON.parse(aiText);
    } catch (err) {
      console.error("Failed to parse Gemini response:", aiText);
      return NextResponse.json({ error: "AI returned invalid format." }, { status: 500 });
    }

    return NextResponse.json({
      screenshotUrl,
      ...resultData
    });

  } catch (error) {
    console.error("Roast API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
