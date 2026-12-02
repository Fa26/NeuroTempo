# NeuroTempo

App web que une neurociencia y música: eliges un estado cerebral (Delta, Theta, Alpha, Beta), genera un pulso binaural con la Web Audio API y busca música afín en la API pública de iTunes.

## Stack
React 18 · TypeScript · Tailwind CSS · Zustand (con persistencia) · Vite · Fetch API · Web Audio API

## Cómo correrlo
```bash
npm install
npm run dev
```

## Qué demuestra
| Requisito | Dónde verlo |
|---|---|
| HTML5 / CSS3 / JS moderno | `index.html`, ES6+ en todo `src/` |
| React + TypeScript | `src/components`, `src/types.ts` |
| Tailwind responsivo | clases `sm:` en `App.tsx` y `StateSelector.tsx` |
| Consumo de APIs | `src/hooks/useTracks.ts` (Fetch + AbortController) |
| Estado global | `src/store/useSessionStore.ts` (Zustand) |
| Código reutilizable | hooks `useBinaural` y `useTracks` separados de la UI |

## Flujo de Git sugerido
Rama `main` estable; una rama por funcionalidad (`feat/binaural`, `feat/favoritos`) y un pull request a `main` para cada una, aunque trabajes solo.

## Despliegue
Sube a GitHub y conecta el repo en Vercel o Netlify (build: `npm run build`, salida: `dist`).

## Ideas para ampliarlo
Pantalla de favoritos, temporizador de sesión, visualizador de ondas con canvas, pruebas con Vitest.
