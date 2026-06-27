// ENDPOINT OLLAMA
const apiUrl = "http://localhost:11434/api/generate";

// API CONSULT
export async function analyzeCV(cvText) {
    // PROMPT API
    const prompt = `Actúa como un reclutador experto. Analiza el siguiente currículum y responde con: 
    RESUMEN:
    HABILIDADES:
    FORTALEZAS:
    DEBILIDADES:
    RECOMENDACIÓN:
    
    CV:${cvText}`;

    const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: "gemma:2b",
            prompt,
            stream: false,
        }),
    });

    if (!response.ok) {
        throw new Error("Error al conectar con la IA");
    }

    const data = await response.json();
    return data.response;
}
