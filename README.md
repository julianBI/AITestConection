<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Google-Gemini_API-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini API" />
</p>

<h1 align="center">🔐 Gemini Key Validator</h1>

<p align="center">
  <strong>Aplicación web segura para validar claves API de Google Gemini</strong><br/>
  <em>Sin exponer tu clave al navegador. Nunca.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Seguridad-La_clave_nunca_se_guarda_en_el_navegador-brightgreen?style=flat-square" alt="Seguridad" />
  <img src="https://img.shields.io/badge/Idioma-Español-orange?style=flat-square" alt="Español" />
  <img src="https://img.shields.io/badge/Nivel-Principiante-blue?style=flat-square" alt="Principiante" />
</p>

---

## 📖 ¿Qué es este proyecto?

Esta es una aplicación web de arquitectura **Cliente-Servidor** que te permite verificar si una clave API de Google Gemini es válida y cuántos modelos de IA tienes disponibles.

La parte más importante: **tu clave API nunca se guarda ni se almacena en el navegador**. La clave solo "pasa" temporalmente al servidor backend, que se encarga de consultar a Google directamente.

### 🛡️ ¿Cómo funciona la seguridad?

```
┌─────────────┐       POST (API Key)       ┌──────────────┐       GET (verificar)      ┌───────────────┐
│  🖥️ React   │  ──────────────────────►   │  🧠 Node.js  │  ──────────────────────►  │  🌐 Google    │
│  (Frontend) │                            │  (Backend)   │                           │  Gemini API   │
│             │  ◄──────────────────────   │              │  ◄──────────────────────  │               │
└─────────────┘     Resultado (✅ o ❌)     └──────────────┘     Lista de modelos      └───────────────┘
```

| Verificación de seguridad | Estado |
|---|---|
| 🔒 ¿Se guarda la clave en `localStorage`? | ❌ **NO** — Nunca se guarda |
| 🔒 ¿Se guarda en cookies? | ❌ **NO** — No se usan cookies |
| 🔒 ¿La clave viaja al backend? | ✅ Sí, solo temporalmente vía POST |
| 🔒 ¿El backend la almacena? | ❌ **NO** — Solo la usa para consultar a Google y la descarta |
| 🔒 ¿Hay claves hardcodeadas en el código? | ❌ **NO** — Todo es dinámico |

---

## 📂 Estructura del Proyecto y Archivos Clave

```
📁 AITestConection/
├── 📁 client/                    ← 🖥️ Frontend (Lo que ves en el navegador)
│   ├── 📁 node_modules/         ← ⚙️ Auto-generado (npm install)
│   ├── 📁 public/               ← ⚙️ Auto-generado (Vite)
│   ├── 📁 src/
│   │   ├── 📁 assets/           ← ⚙️ Auto-generado (Vite)
│   │   ├── ⭐ App.jsx           ← ✍️ ARCHIVO CLAVE #2
│   │   ├── ⭐ App.css           ← ✍️ ARCHIVO CLAVE #3
│   │   ├── index.css            ← ⚙️ Auto-generado (Vite)
│   │   └── main.jsx             ← ⚙️ Auto-generado (Vite)
│   ├── index.html               ← ⚙️ Auto-generado (Vite)
│   ├── ⭐ vite.config.js        ← ✍️ ARCHIVO CLAVE #4
│   ├── package.json             ← ⚙️ Auto-generado (npm init)
│   └── package-lock.json        ← ⚙️ Auto-generado (npm install)
│
├── 📁 server/                    ← 🧠 Backend (El cerebro invisible)
│   ├── 📁 node_modules/         ← ⚙️ Auto-generado (npm install)
│   ├── ⭐ index.js              ← ✍️ ARCHIVO CLAVE #1
│   ├── package.json             ← ⚙️ Auto-generado (npm init)
│   └── package-lock.json        ← ⚙️ Auto-generado (npm install)
│
├── .gitignore
└── README.md
```

> ⭐ = **Archivos creados y escritos manualmente** (la lógica del proyecto)  
> ⚙️ = **Archivos auto-generados** por las herramientas (Vite, npm). Se recrean automáticamente al ejecutar `npm install`.

---

## ⭐ Explicación de los 4 Archivos Clave

### 1. 🧠 `server/index.js` — El Cerebro del Backend

Este es el archivo más importante del proyecto. Es un servidor **Node.js con Express** que actúa como "puente seguro" entre el usuario y Google.

**¿Qué hace?**
- 📩 **Recibe** la API Key que el usuario escribió en el formulario (vía petición POST)
- 🌐 **Consulta** a Google usando esa clave: le pregunta "¿qué modelos de IA tengo disponibles?"
- ✅ **Responde** al frontend si la clave es válida o inválida
- 🔒 **Nunca guarda** la clave — solo la usa momentáneamente

**Tecnologías usadas:**
| Librería | ¿Para qué sirve? |
|---|---|
| `express` | Crear el servidor web fácilmente |
| `cors` | Permitir que React (puerto 5173) hable con el servidor (puerto 3000) |
| `axios` | Hacer la petición HTTP a la API de Google |
| `dotenv` | Leer variables de entorno (configuración segura) |

---

### 2. 🖥️ `client/src/App.jsx` — La Interfaz Visual (React)

Este es el **componente principal** que el usuario ve en su pantalla. Está escrito en **React** (una librería de JavaScript para crear interfaces).

**¿Qué hace?**
- 📝 Muestra un campo de texto donde el usuario pega su API Key
- 👁️ Tiene un botón para mostrar/ocultar la clave (como las contraseñas)
- 📤 Cuando haces clic en "Validar", envía la clave al servidor backend
- 📊 Muestra el resultado: verde si es válida ✅ o rojo si es inválida ❌
- ⏳ Muestra un spinner de carga mientras espera la respuesta

**Conceptos clave de React usados:**
| Concepto | Descripción |
|---|---|
| `useState` | "Memoria" del componente — recuerda la clave, el resultado, etc. |
| `async/await` | Permite esperar la respuesta del servidor sin bloquear la página |
| `axios.post()` | Envía los datos al backend de forma segura |
| JSX | Sintaxis que combina HTML + JavaScript en un solo archivo |

---

### 3. 🎨 `client/src/App.css` — Los Estilos Visuales

Define **cómo se ve** toda la aplicación. Usa un diseño moderno con tema oscuro.

**Efectos visuales incluidos:**
| Efecto | Descripción |
|---|---|
| 🌊 **Glassmorphism** | Tarjeta con fondo semi-transparente y desenfoque (`backdrop-filter: blur`) |
| 🌈 **Degradado en título** | El título "Gemini Key Validator" tiene un degradado azul-violeta |
| ✨ **Animaciones** | Efecto de entrada suave (`fadeIn`) al mostrar resultados |
| 🔄 **Spinner CSS** | Animación de carga giratoria hecha 100% con CSS |
| 🎯 **Hover effects** | El botón se eleva ligeramente al pasar el mouse |
| 🟢🔴 **Colores de estado** | Verde para éxito, rojo para error |

---

### 4. ⚙️ `client/vite.config.js` — Configuración de Vite

Archivo técnico corto pero esencial. **Vite** es la herramienta que compila y sirve la aplicación React durante el desarrollo.

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],  // Le dice a Vite: "estamos usando React"
})
```

> Sin este archivo, Vite no sabría cómo procesar los archivos `.jsx`.

---

## 🗂️ ¿Y todos los demás archivos?

Los archivos restantes son **generados automáticamente** por las herramientas de desarrollo:

| Archivo | Generado por | ¿Qué es? |
|---|---|---|
| `node_modules/` | `npm install` | Todas las librerías descargadas (¡no tocar!) |
| `package.json` | `npm init` | Lista de dependencias del proyecto |
| `package-lock.json` | `npm install` | Versiones exactas de las dependencias |
| `index.html` | Vite | Página HTML base donde React se monta |
| `main.jsx` | Vite | Punto de entrada — conecta React con el HTML |
| `index.css` | Vite | Estilos globales básicos |
| `public/` y `assets/` | Vite | Iconos y recursos estáticos por defecto |
| `eslint.config.js` | Vite | Reglas de calidad de código (opcional) |
| `.gitignore` | Git | Archivos que Git debe ignorar |

---

## 🚀 Guía de Instalación Paso a Paso

### ✅ Pre-requisitos

Antes de empezar, necesitas tener instalado **Node.js** en tu computadora.

1. Ve a 👉 [https://nodejs.org](https://nodejs.org)
2. Descarga la versión **LTS** (la recomendada)
3. Instálalo con las opciones por defecto (siguiente, siguiente, finalizar)
4. Para verificar que se instaló, abre una terminal y escribe:
   ```bash
   node --version
   ```
   Si ves un número como `v20.x.x`, ¡está listo! ✅

---

### 📥 Paso 1: Descargar el Proyecto

**Opción A — Descargar ZIP (más fácil):**
1. En esta página de GitHub, haz clic en el botón verde **`< > Code`**
2. Selecciona **`Download ZIP`**
3. Descomprime el archivo en una carpeta de tu computadora

**Opción B — Clonar con Git (si tienes Git instalado):**
```bash
git clone https://github.com/julianBI/AITestConection.git
```

---

### 🧠 Paso 2: Instalar y Lanzar el SERVIDOR (Backend)

Abre tu **terminal** (PowerShell en Windows, Terminal en Mac/Linux):

```bash
# 1. Navegar a la carpeta del servidor
cd AITestConection/server

# 2. Instalar las dependencias (solo la primera vez)
npm install

# 3. Iniciar el servidor
node index.js
```

**✅ Si ves este mensaje, el servidor está funcionando:**
```
✅ Servidor backend corriendo listo en: http://localhost:3000
```

> ⚠️ **¡No cierres esta terminal!** Déjala abierta mientras usas la app.

---

### 🖥️ Paso 3: Instalar y Lanzar la APP (Frontend)

Abre una **SEGUNDA terminal** (no cierres la primera):

```bash
# 1. Navegar a la carpeta del cliente
cd AITestConection/client

# 2. Instalar las dependencias (solo la primera vez)
npm install

# 3. Iniciar la aplicación
npm run dev
```

**✅ Si ves este mensaje, la app está lista:**
```
  VITE v7.3.1  ready in 300 ms

  ➜  Local:   http://localhost:5173/
```

---

### 🎮 Paso 4: ¡Usar la App!

1. Abre tu navegador (Chrome, Firefox, Edge, etc.)
2. Ve a 👉 **http://localhost:5173**
3. Pega tu clave API de Google Gemini en el campo de texto
4. Haz clic en **"Validar API Key"**
5. Espera el resultado:
   - 🟢 **Verde** = ¡Tu clave es válida! Te muestra cuántos modelos tienes disponibles
   - 🔴 **Rojo** = La clave es inválida o hubo un error

---

### ❓ ¿No tienes una API Key de Gemini?

1. Ve a 👉 [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Inicia sesión con tu cuenta de Google
3. Haz clic en **"Create API Key"**
4. Copia la clave generada
5. ¡Pégala en la app para probarla!

---

## 🤖 Stack Tecnológico

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React_+_Vite-61DAFB?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Backend-Node.js_+_Express-339933?style=for-the-badge&logo=node.js" alt="Node.js" />
  <img src="https://img.shields.io/badge/Estilos-CSS3_Moderno-1572B6?style=for-the-badge&logo=css3" alt="CSS3" />
  <img src="https://img.shields.io/badge/API-Google_Gemini-4285F4?style=for-the-badge&logo=google" alt="Google" />
</p>

---

## 📝 Licencia

Este proyecto fue creado con fines educativos y de demostración.

---

<p align="center">
  <em>Hecho con ❤️ para aprender desarrollo web fullstack</em>
</p>
