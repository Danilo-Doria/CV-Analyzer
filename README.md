# CV-ANALYZER

### **Industria Seleccionada**
Recursos Humanos Analizador de hojas de vida.

## 📄 Descripción del Proyecto

### **Problemática Identificada**
El proceso de reclutamiento y selección de personal suele verse afectado por cuellos de botella en la fase inicial de filtrado. Los reclutadores invierten horas leyendo decenas de currículums de forma manual, lo que puede ralentizar los procesos de contratación y dar pie a sesgos cognitivos o fatiga. Por otro lado, para los candidatos, suele ser difícil obtener retroalimentación inmediata y objetiva sobre cómo mejorar el enfoque de sus hojas de vida antes de postularse.

Además, el uso de herramientas tradicionales de Inteligencia Artificial en la nube para procesar datos personales (como nombres, teléfonos e historiales laborales) despierta serias preocupaciones sobre la **privacidad y confidatibilidad de los datos** de los usuarios.

### **Solución Propuesta**
**CV Analyzer** es una aplicación web moderna que permite automatizar la extracción y el análisis de currículums en formato PDF utilizando **Inteligencia Artificial local**. 

Al integrar el modelo **Gemma:2b** a través de **Ollama**, el sistema procesa el documento directamente en la máquina del usuario, garantizando privacidad absoluta al no enviar datos personales a servidores externos. La aplicación analiza el texto plano extraído del PDF y devuelve una evaluación inmediata dividida en cinco pilares clave: Resumen, Habilidades, Fortalezas, Debilidades y Recomendaciones.

## 🛠️ Tecnologías Utilizadas

* **Frontend:** Vite, Tailwind CSS, JavaScript.
* **Procesamiento de Archivos:** PDF.js (Mozilla) para la extracción de texto en el cliente.
* **Inteligencia Artificial (Local):** Ollama + Modelo `gemma:2b`

## 📂 Estructura del Proyecto

```bash
.
├── index.html
├── LICENCE
├── package.json
├── package-lock.json
├── README.md
├── src
│   ├── api
│   ├── css
│   └── main.js
└── vite.config.ts
```

## 🚀 Instrucciones de Ejecución

Sigue estos pasos para clonar e iniciar el proyecto en tu entorno local.

### **Prerrequisitos**
1. Tener instalado [Node.js](https://nodejs.org/) en tu sistema operativo.
2. Tener instalado [Ollama](https://ollama.com/) en tu sistema operativo.
3. Tener desacargado el modelo gemma:2b:
    ```bash
    ollama pull gemma:2b
    ```
4. Install the dependencies:
    ```bash
    npm install
    npm run dev
    ```

## 👨‍💻 Author

- GitHub: **[Danilo-Doria](https://github.com/Danilo-Doria)**
- LinkedIn: **[Danilo Doria Diaz](https://www.linkedin.com/in/danilo-doria-diaz)**
- Mail: **danilodoria519@gmail.com**

## 📄 License

This project was created for educational purposes and personal learning.