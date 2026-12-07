# Portafolio · Luis Lara

Sitio estático de una sola página: HTML, CSS y JavaScript puros, **sin dependencias ni paso de build**.

## ¿Por qué HTML/CSS/JS puro y no Astro?

| Criterio | HTML/CSS/JS puro | Astro |
|---|---|---|
| Mantenimiento | Editar `js/data.js` y listo | Componentes + `npm` + actualizar dependencias |
| Despliegue | Subir la carpeta a cualquier hosting estático | Requiere `npm run build` (o CI) |
| Rendimiento | ~60 KB propios, cero frameworks | Similar (Astro también envía poco JS) |
| Cuándo cambiar | — | Si quieres blog en Markdown o una página por caso con buen SEO |

Hoy todo el contenido vive en un archivo de datos y los gráficos son SVG propios, así que Astro no aporta lo suficiente para justificar un build. Si más adelante agregas artículos, migrar es sencillo: `data.js` se convierte en colecciones de contenido.

## Estructura

```
index.html        estructura semántica de la página
css/styles.css    tokens de color (claro/oscuro), layout y componentes
js/data.js        ← CONTENIDO: enlaces, proyectos, stack y ruta
js/data.en.js     ← versión en inglés de proyectos, stack y ruta (mismo orden)
js/i18n.js        textos fijos de la página en español e inglés + botón ES/EN
js/charts.js      gráficos SVG interactivos y diagramas de arquitectura
js/main.js        tema, navegación, filtro, modal de casos, contacto
assets/favicon.svg
```

## Antes de publicar (pendientes)

1. En `js/data.js` → `CONFIG`: tu correo, LinkedIn y el enlace al notebook de Colab del proyecto 8.
2. En `js/charts.js` → `DS_RESULTADOS`: reemplaza las métricas ilustrativas del proyecto 8 por las reales y pon `ilustrativo: false`. Los nombres de los segmentos también.
3. Revisa los niveles del stack (`STACK` en `data.js`): son una propuesta.
4. Revisa los textos de impacto: están en términos cualitativos para no exponer cifras.

## Idiomas

El botón **ES / EN** de la barra superior cambia todo el sitio (textos, casos y gráficos) y recuerda la elección. Al agregar o editar un proyecto en `data.js`, actualiza también su versión en `data.en.js`.

## Probar en local

```powershell
python -m http.server 8765
```

Abre http://127.0.0.1:8765

## Desplegar gratis

- **GitHub Pages**: crea un repo `tu-usuario.github.io` (o cualquier repo con Pages activado desde la rama `main`, carpeta raíz) y sube estos archivos.
- **Netlify / Cloudflare Pages / Vercel**: arrastra la carpeta o conecta el repo; sin comando de build, directorio de publicación `/`.

## Reglas de confidencialidad aplicadas

- Proyectos 1–7 anonimizados: “una AFP líder en Colombia”, sin nombres de clientes, campos sensibles ni capturas.
- Todos sus gráficos usan datos sintéticos generados en `charts.js`, y cada caso lo indica.
- Solo el proyecto 8 (dataset público de Kaggle) enlaza a código y resultados reales.

## Accesibilidad

HTML semántico, enlace “saltar al contenido”, navegación por teclado (tarjetas, filtros, modal con `<dialog>`, Esc para cerrar), foco visible, `prefers-reduced-motion`, tabla de datos para cada gráfico, paleta de gráficos validada para daltonismo en claro y oscuro, y la identidad de las series nunca depende solo del color (leyendas y etiquetas directas).
