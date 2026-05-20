# 🎓 Profe IA · Isidora — Exámenes UCE 1° Medio

Dashboard de estudio personalizado para **Isidora**, preparando los **Exámenes de Validación de Estudios (UCE)** del Ministerio de Educación de Chile — Primero Medio.

Incluye: Lengua y Literatura · Matemática · Ciencias Naturales · Historia/Geografía y CC.SS. · Inglés

---

## 🚀 DESPLIEGUE EN RENDER (paso a paso)

### Paso 1 — Sube el proyecto a GitHub

```bash
git init
git add .
git commit -m "Profe IA Isidora UCE v1.0"
git remote add origin https://github.com/TU_USUARIO/profe-ia-isidora.git
git push -u origin main
```

### Paso 2 — Crea cuenta en Render
Ve a https://render.com y regístrate (gratis).

### Paso 3 — Crea un Web Service
1. Click en **"New +"** → **"Web Service"**
2. Conecta tu repositorio de GitHub
3. Render detecta el `render.yaml` automáticamente

Configuración manual si lo hace a mano:
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Node Version:** 18+

### Paso 4 — Agrega la API Key de Anthropic
1. En el dashboard de Render, ve a tu servicio
2. Click en **"Environment"** (menú izquierdo)
3. Agrega:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-TU_CLAVE_AQUI`
4. Click **"Save Changes"**

### Paso 5 — Deploy
Click **"Manual Deploy"** → **"Deploy latest commit"**

Espera 3-5 minutos. Render te dará una URL como:
`https://profe-ia-isidora.onrender.com`

**¡Esa URL es la que le das a Isidora!** 🎉

---

## 💻 DESARROLLO LOCAL

### Requisitos
- Node.js 18 o superior
- npm

### Instalar y correr

```bash
# 1. Instala dependencias
npm install

# 2. Configura la API Key
cp .env.example .env
# Edita .env y pega tu ANTHROPIC_API_KEY

# 3. Corre en modo desarrollo (servidor + Vite)
npm run dev
```

Abre http://localhost:5173

---

## 📱 CARACTERÍSTICAS

- ✅ **5 asignaturas UCE** con módulos por OA del temario oficial MINEDUC
- ✅ **Sofía**, asistente IA especializada en exámenes libres UCE
- ✅ **Contenido completo** basado en el Decreto Bases Curriculares N°614/2013
- ✅ **Recursos externos** por asignatura (Khan Academy, BBC, etc.)
- ✅ **Diseño mobile-first** optimizado para celular
- ✅ **Sin base de datos**: todo el progreso se guarda en el navegador

---

## 📋 ESTRUCTURA DEL PROYECTO

```
profe-ia-isidora/
├── server.js           ← Servidor Express + proxy Anthropic
├── package.json        ← Dependencias y scripts
├── render.yaml         ← Config automática de Render
├── vite.config.ts      ← Config de Vite
├── .env.example        ← Plantilla de variables de entorno
└── src/
    ├── App.tsx                   ← Componente raíz
    ├── main.tsx                  ← Entry point React
    ├── index.css                 ← Estilos globales
    ├── types.ts                  ← TypeScript types
    ├── data/
    │   └── materias.ts           ← TODO el contenido educativo UCE
    ├── store/
    │   └── chatStore.ts          ← Estado global del chat (Zustand)
    ├── utils/
    │   └── cn.ts                 ← Utilidad clases CSS
    └── components/
        ├── Dashboard.tsx         ← Pantalla principal
        ├── MateriaDetalle.tsx    ← Vista de cada asignatura
        ├── ChatIA.tsx            ← Chat con Sofía (Profe IA)
        └── Perfil.tsx            ← Perfil e información
```

---

## 🔑 VARIABLES DE ENTORNO

| Variable | Descripción | Obligatoria |
|----------|-------------|-------------|
| `ANTHROPIC_API_KEY` | API Key de Anthropic (claude-sonnet) | ✅ Sí |
| `PORT` | Puerto del servidor (Render lo pone automáticamente) | No |

---

## ❓ PROBLEMAS FRECUENTES

**"La IA no responde"**
→ Verifica que la `ANTHROPIC_API_KEY` esté correctamente configurada en Render → Environment

**"Error 500 en /api/chat"**
→ La API Key puede ser inválida o haber expirado. Genera una nueva en https://console.anthropic.com

**"La app carga pero está en blanco"**
→ Asegúrate de que el Build Command terminó correctamente. Revisa los logs en Render → Logs

**"Quiero cambiar el nombre de Isidora"**
→ Busca "Isidora" en los archivos y reemplaza con el nombre que necesites. Archivos clave: `App.tsx`, `Dashboard.tsx`, `ChatIA.tsx`, `Perfil.tsx` y el systemPrompt en `ChatIA.tsx`.
