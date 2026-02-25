# Download POC

UI para probar los endpoints de descarga de archivos.

## Requisitos

- Node.js 18+
- Angular CLI: `npm install -g @angular/cli`

## Cómo correrlo

```bash
npm install
npm start
```

Abre **http://localhost:4200**

## Importante — CORS

Tu backend debe tener CORS habilitado para `http://localhost:4200`, de lo contrario el browser bloqueará los requests.

## Cómo usarlo

1. Cambia la **API Base URL** si tu backend no corre en `http://localhost:8080`
2. Prueba cada sección:

### Archivo individual
- Ingresa la ruta del archivo y haz click en **Descargar archivo**
- Si el archivo existe → se descarga automáticamente
- Si no existe → muestra el error del servidor (`codigo` + `mensaje`)

### ZIP
- Ingresa las rutas que quieras descargar (una por línea)
- Pon el nombre del ZIP y haz click en **Descargar ZIP**

## Formato de los requests

**Archivo individual** — `POST /dirAbogado/descarga-archivo`
```json
{
  "archivo": "ruta/relativa/del/archivo.pdf"
}
```

**ZIP** — `POST /dirAbogado/descarga-archivosZip`
```json
{
  "archivos": [
    "ruta/relativa/archivo1.pdf",
    "ruta/relativa/archivo2.pdf"
  ],
  "nombreZip": "nombre-descarga.zip"
}
```
