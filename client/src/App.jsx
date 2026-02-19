import { useState } from 'react'; // "useState" nos permite recordar datos (como la API Key).
import axios from 'axios';        // "axios" la usamos para enviar mensajes al servidor.
import './App.css';               // Importamos los estilos para que se vea bonito.

// Este es el COMPONENTE PRINCIPAL de la aplicación.
// Imagínalo como una función que devuelve HTML inteligente.
function App() {
  // 1. ESTADO (La memoria del componente)
  const [apiKey, setApiKey] = useState('');   // Guarda lo que el usuario escribe en el input.
  const [showKey, setShowKey] = useState(false); // Decide si mostramos la contraseña o puntitos.
  const [result, setResult] = useState(null);    // Guarda la respuesta del servidor (éxito o error).
  const [loading, setLoading] = useState(false); // ¿Estamos esperando respuesta? (para mostrar el spinner).

  // 2. FUNCIÓN DE VALIDACIÓN
  // Esta función se ejecuta cuando le das clic al botón "Validate".
  const handleValidate = async () => {
    // Si la caja de texto está vacía o solo tiene espacios, no hacemos nada.
    if (!apiKey.trim()) return;

    setLoading(true); // Activamos el modo "cargando" (deshabilita el botón).
    setResult(null);  // Borramos cualquier mensaje anterior.

    try {
      // 3. CONEXIÓN CON EL BACKEND
      // Aquí enviamos la carta (post) a nuestro servidor Node.js en el puerto 3000.
      const response = await axios.post('http://localhost:3000/validate-api-key', {
        apiKey: apiKey.trim() // Enviamos la llave limpia (sin espacios extra).
      });

      // 4. SI TODO SALE BIEN (Éxito)
      if (response.data.valid) {
        setResult({
          type: 'success', // Guardamos que fue un éxito (para pintarlo verde).
          message: response.data.message,
          details: response.data.details
        });
      }
    } catch (error) {
      // 5. SI ALGO SALE MAL (Error)
      // Si el servidor nos devuelve un error (400, 500, etc.) caemos aquí.
      setResult({
        type: 'error',   // Guardamos que fue un error (para pintarlo rojo).
        message: error.response?.data?.error || 'No se pudo conectar con el servidor de validación.'
      });
    } finally {
      setLoading(false); // Pase lo que pase, terminamos de cargar.
    }
  };

  // 6. RENDERIZADO (Lo que ve el usuario)
  return (
    <div className="card">
      <h1>Gemini Key Validator</h1>
      <p style={{ marginBottom: '2rem', color: '#94a3b8' }}>
        Validador seguro de API Key usando Node.js como puente.
      </p>

      {/* GRUPO DEL INPUT (Caja de texto + Ojo) */}
      <div className="input-group">
        <input
          type={showKey ? 'text' : 'password'} // Cambia entre texto y password de verdad.
          placeholder="Pega tu API Key aquí..."
          value={apiKey}
          // Cada vez que escribes, actualizamos la memoria (setApiKey).
          onChange={(e) => setApiKey(e.target.value)}
          // Si presionas ENTER, también validamos.
          onKeyDown={(e) => e.key === 'Enter' && handleValidate()}
        />
        <button
          className="toggle-btn"
          onClick={() => setShowKey(!showKey)} // Invierte el valor true/false.
          title={showKey ? "Ocultar" : "Mostrar"}
        >
          {showKey ? '👁️' : '🔒'}
        </button>
      </div>

      {/* BOTÓN DE VALIDAR */}
      <button
        className="validate-btn"
        onClick={handleValidate}
        disabled={loading || !apiKey} // Se desactiva si carga o si está vacío.
      >
        {loading ? (
          <>
            <span className="loader"></span> Validando...
          </>
        ) : (
          'Validar API Key'
        )}
      </button>

      {/* MENSAJE DE RESULTADO (Solo se muestra si "result" tiene datos) */}
      {result && (
        <div className={`result ${result.type}`}>
          <strong>{result.type === 'success' ? '¡VÁLIDO!' : 'ERROR'}</strong>
          <p>{result.message}</p>
          {result.details && <small style={{ display: 'block', color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>{result.details}</small>}
        </div>
      )}
    </div>
  );
}

export default App;
