// ==========================================
// SERVIDOR (BACKEND) - NODE.JS + EXPRESS
// ==========================================
// Este archivo es el "cerebro" de tu aplicación en el servidor.
// Su trabajo es recibir la petición de la página web (FrontEnd),
// hablar con Google para validar la llave, y devolver la respuesta.

// 1. IMPORTAR LIBRERÍAS (Ingredientes del servidor)
const express = require('express'); // El framework para crear el servidor web fácil.
const cors = require('cors');       // Permite que tu página web (cliente) hable con este servidor (backend).
const axios = require('axios');     // Una herramienta para hacer peticiones a otras URLs (como a Google).
require('dotenv').config();         // Permite leer variables de entorno (configuración secreta).

// 2. CONFIGURACIÓN INICIAL
const app = express(); // Creamos la "aplicación" de Express.
const PORT = 3000;     // Definimos en qué puerto escuchará nuestro servidor.

// 3. MIDDLEWARES (Funciones intermedias)
app.use(cors());        // ¡IMPORTANTE! Habilita el acceso desde cualquier origen (tu React app).
app.use(express.json()); // Permite que el servidor entienda datos JSON que le envíen.

// 4. RUTAS (Endpoints)
// Esta es la dirección a la que React enviará la API Key para validarla.
// Se llama mediante una petición POST a: http://localhost:3000/validate-api-key
app.post('/validate-api-key', async (req, res) => {
    // A. Recibir el dato
    // 'req.body' contiene lo que React nos envió. Extraemos la 'apiKey'.
    const { apiKey } = req.body;

    // B. Validación básica
    if (!apiKey) {
        return res.status(400).json({ error: '¡Falta la API Key! Por favor envíala.' });
    }

    try {
        console.log("Iniciando validación con Google...");

        // C. Preguntar a Google (La prueba real)
        // En lugar de intentar "generar texto" (que gasta saldo), simplemente le pedimos
        // a Google: "¿Qué modelos de IA tengo disponibles con esta llave?".
        // Si la llave es válida, Google nos dará la lista. Si no, nos dará error.
        const response = await axios.get(
            `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
        );

        // D. Procesar respuesta de Google
        if (response.status === 200 && response.data.models) {
            // ¡Éxito! Google respondió "OK" (200) y nos dio la lista de modelos.

            // Verificamos si tiene acceso a los modelos rápidos ("flash").
            const hasFlash = response.data.models.some(modelo => modelo.name.includes('flash'));

            // Enviamos la respuesta positiva a React
            return res.json({
                valid: true,
                message: '¡API Key Válida! Conexión exitosa con Google Gemini.',
                details: `Acceso confirmado. Modelos disponibles: ${response.data.models.length}`,
                hasFlashAccess: hasFlash
            });
        } else {
            // Algo raro pasó, Google respondió pero no dio modelos.
            return res.status(400).json({
                valid: false,
                error: 'La API Key parece válida pero no devolvió modelos.'
            });
        }

    } catch (error) {
        // E. Manejo de Errores (Si algo sale mal)
        console.error("Error en validación:", error.response?.data || error.message);

        let mensajeError = 'API Key inválida o Error de Red';

        // Si Google nos dio un mensaje de error específico, lo usamos.
        if (error.response && error.response.data && error.response.data.error) {
            mensajeError = error.response.data.error.message;
        }

        // Enviamos el error a React para que lo muestre en rojo.
        return res.status(400).json({
            valid: false,
            error: mensajeError
        });
    }
});

// 5. INICIAR EL SERVIDOR
// Le decimos a la computadora que empiece a escuchar peticiones.
app.listen(PORT, () => {
    console.log(`✅ Servidor backend corriendo listo en: http://localhost:${PORT}`);
});
