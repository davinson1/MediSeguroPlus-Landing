# MediSeguroPlus-Landing — Contexto para Claude Code

## Qué es este proyecto

Landing page pública de marketing para MediSeguro+ (SaaS de historia
clínica electrónica para consultorios médicos independientes en
Colombia). Vivirá en el dominio raíz `mediseguroplus.com`, separada
de la app real (que se movería a `app.mediseguroplus.com`, repos
hermanos `D:\Projects\MedicalRecords` y `D:\Projects\MedicalRecords-Web`).

## Stack

HTML/CSS/JS plano, sin build step ni dependencias. Elegido sobre
Angular por SEO (HTML ya renderizado, sin necesitar SSR) y carga
rápida — la página es de una sola sección larga, no necesita routing
ni framework.

## Estructura

```
index.html
css/styles.css
js/main.js       # IntersectionObserver para el fade-in de las tarjetas
assets/logo.png  # copiado desde MedicalRecords-Web/public/logo.png
```

## Contacto

Solo WhatsApp por ahora (decisión del cliente, sin formulario ni
correo como respaldo). Número: +57 318 491 2641, vía enlaces
`https://wa.me/573184912641?text=...` con mensaje predefinido.

## Marca

Verde `#10b981` como color principal (mismo que la app real).
Diseño flat, sin gradientes ni sombras exageradas.

## Efectos visuales

- Ícono del hero: línea de pulso ECG dibujándose en loop, puro
  CSS (`stroke-dasharray`/`stroke-dashoffset` + `@keyframes`).
- Tarjetas de beneficios: fade-in + desplazamiento hacia arriba,
  escalonado por `nth-child`, disparado por `IntersectionObserver`
  al hacer scroll (no solo al cargar la página).
- Botones: hover con `transform: scale()` + cambio de color, CSS puro.
- Todo respeta `prefers-reduced-motion: reduce`.

## Despliegue (pendiente de decidir)

Al ser estático, candidatos naturales: Netlify, Vercel o GitHub
Pages, apuntando el dominio raíz `mediseguroplus.com` ahí, mientras
`app.mediseguroplus.com` sigue apuntando al Droplet de DigitalOcean.
