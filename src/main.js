import { analyzeCV } from "./api/cv.service";
import "./css/styles.css";
import * as pdfjsLib from "pdfjs-dist";
import Swal from 'sweetalert2'

// "WORKER" LIBRARY CONFIGURATION USING CDN
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const cvFileInput = document.getElementById("cvFile");
const fileLabel = document.getElementById("fileLabel");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

let selectedFile = null;

cvFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    console.log(e.target.files[0]);

    if (file && file.type === "application/pdf") {
        selectedFile = file;
        fileLabel.innerHTML = `Archivo seleccionado: <span class="text-cyan-400 font-semibold">${file.name}</span>`;
    } else {
        Swal.fire({
          title: "Error!",
          text: "Por favor, selecciona un archivo PDF válido.",
          icon: "error"
        });1
        cvFileInput.value = "";
        selectedFile = null;
        fileLabel.innerHTML = 'Arrastra tu CV aquí o <span class="text-cyan-500 underline">haz clic para buscar</span>';
    }
});

// EXTRACT TEXT FROM ALL PDF's PAGES
async function extractTextFromPDF(file) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();

        const pageText = textContent.items.map(item => item.str).join(" ");
        fullText += pageText + "\n";
    }

    return fullText;
}

// ANALIZE CV BUTTON LOGIC
analyzeBtn.addEventListener("click", async () => {
    if (!selectedFile) {
        Swal.fire({
          title: "Error!",
          text: "Por favor, sube un archivo PDF primero.",
          icon: "error"
        });
        return;
    }

    try {
        analyzeBtn.disabled = true;
        result.classList.remove("hidden");
        result.innerHTML = `
          <div class="text-center text-slate-400 animate-pulse">
            Leyendo y extrayendo texto del PDF...
          </div>`;

        const cvText = await extractTextFromPDF(selectedFile);

        if (!cvText.trim()) {
            throw new Error("No se detectó texto en el PDF. Asegúrate de que no sea una imagen escaneada.");
        }

        result.innerHTML = `
          <div class="text-center text-cyan-400 animate-pulse">
            La IA esta analizando el perfil... esto puede tardar un momento.
          </div>`;

        const analysis = await analyzeCV(cvText);

        result.innerHTML = `
          <div class="space-y-4">
            <h2 class="text-2xl font-bold text-cyan-400">
              Resultado del análisis
            </h2>

            <div class="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <pre class="whitespace-pre-wrap text-slate-300 font-sans leading-relaxed">${analysis}</pre>
            </div>
          </div>`;
          
    } catch (error) {
        console.error(error);

        result.innerHTML = `
          <div class="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl">
            ${error.message || "Error al analizar el CV."}
          </div>`;
  
    }

    analyzeBtn.disabled = false;
});