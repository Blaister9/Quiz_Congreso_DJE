# Quiz Feria de Servicios 2026

Quiz interactivo de la Agencia Nacional de Defensa Jurídica del Estado para la Feria de Servicios 2026.

## Estructura definitiva

```text
Quiz-Congreso-DJE/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── assets/
│   └── images/
│       ├── bg-home.png
│       ├── bg-quiz.png
│       ├── bg-win-lose.png
│       └── logo-defensa.png
└── README.md
```

## Requisitos

- Ninguna dependencia ni paso de compilación: es HTML, CSS y JavaScript puros.
- Cualquier navegador moderno (Edge, Chrome, Firefox, Safari).
- Opcional para desarrollo: Python 3 o Node.js solo para levantar un servidor estático local.

## Cómo abrir

Abre `index.html` directamente en el navegador. La aplicación funciona sin servidor, sin backend y sin dependencias externas.

Para servirla localmente por HTTP (opcional):

```bash
# Con Python
python -m http.server 8765
# o con Node.js
npx serve .
```

Luego visita `http://localhost:8765`.

## Despliegue

No hay comando de build ni directorio de salida: se publica la raíz del repositorio tal cual.

### Netlify (recomendado)

El repositorio incluye `netlify.toml` con la configuración lista.

1. En Netlify: **Add new site → Import an existing project → GitHub**.
2. Selecciona el repositorio `Blaister9/Quiz_Congreso_DJE`, rama `main`.
3. Netlify detecta `netlify.toml` automáticamente. Verifica:
   - Build command: *(vacío)*
   - Publish directory: `.` (raíz)
4. Haz clic en **Deploy**. No se requieren variables de entorno.

### Vercel (alternativa)

1. En Vercel: **Add New → Project → Import** el repositorio.
2. Framework Preset: **Other**.
3. Root Directory: `./` — Build Command: *(vacío)* — Output Directory: *(vacío)*.
4. **Deploy**. No se requieren variables de entorno.

## Variables de entorno

No se requiere ninguna. Toda la persistencia es `localStorage` del navegador.

## Funcionalidades

- Registro de visitante con nombre completo y número de identificación.
- Prevención de registros duplicados por identificación.
- Ingreso exacto por identificación o por nombre completo, con búsqueda tolerante a mayúsculas y tildes.
- Validación de usuarios que ya participaron.
- Selección accesible de exactamente dos direcciones.
- Quiz de tres preguntas aleatorias de Verdadero o Falso.
- Temporizador de 20 segundos por pregunta.
- Retroalimentación visual de respuesta correcta, incorrecta o tiempo agotado.
- Resultado aprobado con dos o más respuestas correctas.
- Tabla de líderes persistida en `localStorage`.
- Reinicio administrativo de datos del evento.
- Música y efectos de sonido mediante Web Audio API.
- Diseño responsive mobile first.

## Persistencia

Se conservan exactamente estas claves:

- `djeFair3_regs`
- `djeFair3_scores`

> **Limitación:** al no existir backend, los registros y la tabla de líderes viven en el `localStorage` de cada navegador/dispositivo. Los datos NO se comparten entre dispositivos distintos: cada tótem o equipo del evento tendrá su propia tabla de líderes.

## Personalización

| Qué cambiar | Dónde |
|---|---|
| Preguntas, categorías y respuestas | `js/app.js` |
| Tiempo por pregunta | `TIMER_SECS` en `js/app.js` |
| Preguntas por quiz | `Q_PER_QUIZ` en `js/app.js` |
| Colores y layout | `css/styles.css` |
| Imágenes | `assets/images/` |

## Compatibilidad

Funciona en navegadores modernos como Edge, Chrome, Firefox y Safari. El zoom del navegador no está deshabilitado.
