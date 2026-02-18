const http = require('http');

const server = http.createServer((req, res) => {
    // 1. Permisos para que React pueda hablar con la API (CORS)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // --- AQUÍ ESTÁN LOS SERVICIOS QUE PEDISTE ---

    // SERVICIO 1: Registrar Compra Completa (POST)
    // Este servicio hará todo lo que pediste: Cliente, Inventario y Domicilio
    if (req.url === '/api/procesar-compra' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const data = JSON.parse(body);

            // LOGICA QUE SIMULA EL TRABAJO EN BASE DE DATOS:
            console.log("--- PROCESANDO NUEVA ORDEN ---");
            console.log("1. Guardando Cliente:", data.cliente.nombre);
            console.log("2. Descontando del Inventario:", data.articulos.length, "artículos");
            
            if (data.usaDomicilio) {
                console.log("3. Programando Domicilio para:", data.domicilio.direccion);
            }

            // Respuesta al Frontend
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                status: "success",
                mensaje: "¡Orden de Pet Stock procesada!",
                detalles: {
                    cliente: data.cliente.nombre,
                    articulos_procesados: data.articulos.length,
                    domicilio_programado: data.usaDomicilio ? "SÍ" : "NO"
                }
            }));
        });
    }

    // SERVICIO 2: Consultar Inventario (GET)
    else if (req.url === '/api/inventario' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify([
            { id: 1, nombre: "Comida Perro 1kg", stock: 50 },
            { id: 2, nombre: "Juguete Hueso", stock: 20 }
        ]));
    }
if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ mensaje: "¡Bienvenida! La API de Pet Stock está activa." }));
        return;
    }
    // Si la ruta no existes
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Servicio no encontrado" }));
    }
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`API de Pet Stock funcionando en http://localhost:${PORT}`);
    console.log(`Servicios listos: POST /api/procesar-compra y GET /api/inventario`);
});