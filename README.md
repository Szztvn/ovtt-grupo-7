# Portafolio OVTT — Grupo 7 / UNMSM

Sitio estático preparado para GitHub Pages, sin dependencias ni instalación de paquetes.

## Revisar localmente
Descomprime el archivo. Abre `index.html` en un navegador; los filtros, gráficos y PDF funcionan localmente.

## Publicar en GitHub Pages
1. En GitHub, crea un repositorio nuevo, por ejemplo `ovtt-grupo-7`. Revisa antes qué documentos y datos de tu equipo están autorizados para publicación pública.
2. Copia **el contenido interior** de la carpeta del sitio (index.html, styles.css, app.js, datos.js, documentos/, datos/, .nojekyll y README.md) a la raíz de la rama main. GitHub permite subir archivos desde Add file → Upload files. Si no se conservan carpetas, usa GitHub Desktop o git.
3. Settings → Pages → Source: Deploy from a branch → main → /(root) → Save.
4. Espera la publicación y abre la URL que aparece en Pages. Si no funciona, comprueba que index.html esté en la raíz.
5. Antes de presentar, prueba el enlace desde una ventana privada, cada PDF y ambos filtros del dashboard.

Guía oficial: https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Completar antes de entregar
- Añade el PDF del informe final en documentos/ con el nombre informe-final.pdf. Las semanas 13 y 14 ya están incorporadas.
- Cambia `ready:false` por `ready:true` en los elementos correspondientes de app.js. Actualiza el texto de la sección de proyecto con el título, objetivo, arquitectura y resultados reales. Quita el aviso de documentación pendiente una vez completado.
- Completa el registro parcial datos/bitacora-ia.csv según el uso real de IA; añade la declaración de uso de IA sin firmas personales al sitio (la versión firmada va en la entrega privada).
- Si el docente exige explícitamente Power BI, Tableau o Looker Studio, importa datos/patentes-trl.csv en esa herramienta y vincula o incrusta el dashboard. El sitio incluye ya una visualización interactiva propia; no equivale a haber publicado un informe de esas plataformas.
- Los datos de patentes y TRL se transcribieron de las tablas de semana 12, páginas 161–162 del consolidado. Se recalculó CAGR y cuota a partir de los valores de 2021 y 2026. No inventamos los valores intermedios; incorpora el dataset original de 30 registros si lo tienes.
- Las copias 1–12 provienen del consolidado (págs. 53–164); las nuevas copias 1, 3–12 coinciden en texto con las anteriores. Los archivos entregados 2.pdf y 4.pdf son idénticos, por ello se conserva el plan independiente de semana 2 del consolidado y el archivo de semana 4 con la matriz. La versión independiente de semana 2 recibida posteriormente coincide en texto con el plan del consolidado y se incorporó como copia actualizada. Semanas 13 y 14 provienen de los avances PIRA-CONECTA. Se omiten códigos estudiantiles. Conserva originales privados. Revisa los PDF y obtén consentimiento de los integrantes para publicar sus nombres/documentos. GitHub Pages normalmente es público: no subas firmas, datos personales sensibles ni credenciales.
- Mantén la rúbrica de autoevaluación y las firmas en el informe privado.

## Archivos
`index.html`: estructura del sitio; `styles.css`: estilos; `datos.js`: índice y datos; `app.js`: interacciones; `documentos/`: evidencias; `datos/`: CSV de tendencias y registro parcial de bitácora.
