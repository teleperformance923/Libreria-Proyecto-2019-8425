
# Selenium (Node.js) — Kit mínimo

Incluye pruebas con **Selenium WebDriver + Mocha** para el proyecto **Reserva de Libros**.

## Requisitos
- Node 18+
- App corriendo en http://localhost:5173
- Google Chrome instalado

## Instalación
```bash
npm i
```

## Ejecutar
```bash
npm run test:smoke     # solo prueba de humo (guarda screenshot)
npm test               # corre todos los tests (smoke + login + reserva)
npm run test:headless  # sin ventana
```

## Capturas
Se guardan en `./artifacts/` con nombres: `[timestamp]_[paso].png`.
