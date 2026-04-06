const http = require("http");
const fs = require("fs/promises");
const path = require("path");

const PORT = 3000;
// Ajustamos el path para que apunte a tu carpeta public donde están los archivos del café
const PUBLIC_PATH = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

const server = http.createServer(async (req, res) => {
  // 1. Logger de peticiones (Muy útil para debugear en el parcial)
  console.log(`${new Date().toLocaleTimeString()} - ${req.method} ${req.url}`);

  try {
    // 2. Determinar la ruta del archivo
    // Si la URL es "/" cargamos index.html, de lo contrario usamos la URL pedida
    let pathname = req.url === "/" ? "/index.html" : req.url;
    const ext = path.extname(pathname);
    const fullPath = path.join(PUBLIC_PATH, pathname);

    // 3. Leer el archivo y determinar su tipo de contenido
    const contentType = MIME_TYPES[ext] || "text/plain";
    const content = await fs.readFile(fullPath);

    // 4. Enviar respuesta exitosa
    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  } catch (err) {
    // 5. Manejo de errores (Si el archivo no existe o hay error de servidor)
    const statusCode = err.code === "ENOENT" ? 404 : 500;
    const msg =
      statusCode === 404
        ? "Archivo no encontrado"
        : "Error interno del servidor";

    res.writeHead(statusCode, { "Content-Type": "text/plain" });
    res.end(`${statusCode} - ${msg}`);
    console.error(`Error: ${err.message}`);
  }
});

// 6. Encendido del servidor
server.listen(PORT, () => {
  console.log("-----------------------------------------");
  console.log(`☕ Lumina Café corre en: http://localhost:${PORT}`);
  console.log(`📂 Sirviendo archivos desde: ${PUBLIC_PATH}`);
  console.log("-----------------------------------------");
});
