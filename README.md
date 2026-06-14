# UniTrack Angular - Guía de Instalación y Ejecución

## Estructura del Proyecto

```
unitrack-angular/
├── package.json          ← Backend (Express)
├── tsconfig.json
├── server.ts             ← Servidor Express
├── src/                  ← Backend fuente
│   ├── types.ts
│   ├── routes/
│   ├── controllers/
│   └── services/dataStructures/
└── frontend/             ← Angular App
    ├── package.json
    ├── angular.json
    ├── proxy.conf.json
    └── src/
        ├── main.ts
        ├── styles.css
        └── app/
            ├── app.component.ts
            ├── models/types.ts
            ├── services/api.service.ts
            └── components/
                ├── estudiantes/
                ├── cursos/
                ├── catedraticos/
                └── grafo/
```

## Pasos para correr el proyecto

### Paso 1 — Instalar dependencias del backend
Abrir terminal en la carpeta raíz (donde está server.ts):
```
npm install
```

### Paso 2 — Instalar dependencias del frontend
```
cd frontend
npm install
cd ..
```

### Paso 3 — Correr backend (Terminal 1)
Desde la carpeta raíz:
```
npx tsx server.ts
```
Verás: UniTrack Backend corriendo en http://localhost:3000

### Paso 4 — Correr frontend Angular (Terminal 2)
```
cd frontend
npm start
```
Verás: Angular Live Development Server is listening on localhost:4200

### Paso 5 — Abrir en el navegador
http://localhost:4200
