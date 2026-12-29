<p align="center"><img src="assets/icon128.png" alt="GalleryPRO" width="104" /></p>

<h1 align="center">GalleryPRO</h1>

<p align="center"><strong>Encontrá fotos sin álbum y explorá tu biblioteca de Google Fotos con filtros y una galería independiente.</strong></p>

<p align="center">
  <a href="https://github.com/GermanBartoli/gallerypro/releases"><img src="https://img.shields.io/github/v/release/GermanBartoli/gallerypro?label=versi%C3%B3n&amp;style=flat-square&amp;color=3567a5" alt="Última versión publicada" /></a>
  <img src="https://img.shields.io/badge/Tecnolog%C3%ADa-JavaScript%20%2B%20Manifest%20V3-3567a5?style=flat-square" alt="Tecnología · JavaScript + Manifest V3" />
  <img src="https://img.shields.io/badge/Funci%C3%B3n-Filtros%20por%20%C3%A1lbum-3567a5?style=flat-square" alt="Función · Filtros por álbum" />
  <img src="https://img.shields.io/badge/Funci%C3%B3n-Solo%20lectura-3567a5?style=flat-square" alt="Función · Solo lectura" />
  <a href="https://github.com/GermanBartoli/gallerypro"><img src="https://img.shields.io/badge/GitHub-GermanBartoli-181717?logo=github" alt="Repositorio" /></a>
  <a href="https://github.com/GermanBartoli/gallerypro/actions/workflows/validar.yml"><img src="https://github.com/GermanBartoli/gallerypro/actions/workflows/validar.yml/badge.svg" alt="Verificaciones" /></a>
</p>

<p align="center">
  <a href="https://github.com/GermanBartoli/gallerypro/releases">Descargas</a> ·
  <a href="#primeros-pasos">Empezar</a> ·
  <a href="#mapa-del-repositorio">Mapa del repositorio</a> ·
  <a href="#autoría-de-esta-documentación">Autoría</a>
</p>

![GalleryPRO](docs/media/gallerypro-logo.png)

## Primeros pasos

1. Instalá el ZIP de la versión elegida siguiendo la sección Instalación.
2. Abrí Google Fotos, pulsá GalleryPRO y luego **Analizar biblioteca**. Esperá a que termine antes de interpretar «Sin álbum».
3. Combiná filtros, abrí la galería o consultá los álbumes de una foto. Usá Actualizar análisis después de cambiar tu biblioteca.

## Referencia y detalles

Activá el filtro, encontrá las fotos sin álbum y explorá tu galería. **Pulsá el GIF para ver el video completo.**

[![GalleryPRO en tres pasos: activar el filtro, ver las fotos sin álbum y explorar la galería](docs/media/gallerypro-demo.gif)](https://photos.app.goo.gl/bGoM5rxr7TchDGWR9)

Extensión de Chrome para encontrar fotos que no pertenecen a ningún álbum accesible desde tu cuenta. Incluye un filtro reversible dentro de Google Fotos y una galería independiente dentro de la misma pestaña.

## Qué hace

- Analiza los álbumes propios y compartidos que aparecen en la colección de tu cuenta.
- Compara sus elementos con la biblioteca principal, recorriendo todas las páginas.
- Oculta las fotos con pertenencia confirmada a un álbum.
- Muestra las fotos sin álbum en una galería con miniaturas y enlaces al original.
- Permite cancelar y actualizar el análisis, con progreso visible.
- Trabaja en modo de solo lectura: no borra, mueve ni modifica contenido.

## Descargas

Elegí la versión desde [Releases de GitHub](https://github.com/GermanBartoli/gallerypro/releases):

- **v0.3.0 (preliminar):** panel nativo de Chrome, flecha del menú izquierdo, filtros combinados, álbumes por foto, galería configurable y tema automático.
- **v0.2.0:** botón junto a «+» y panel lateral que ajusta el espacio de las fotos.
- **v0.1.0:** versión original con panel flotante.

Descargá el ZIP de GalleryPRO, descomprimilo y cargá esa carpeta en Chrome mediante **Cargar descomprimida**.

## Instalación

`pnpm test` usa [Bun 1.5.0](https://bun.com/docs/installation) con aislamiento por archivo. Para ejecutar las mismas pruebas con Node.js, usá `pnpm run test:node`.

- `pnpm run lint` revisa el código y falla si hay errores o advertencias.
- `pnpm run fmt:check` revisa sin escribir los archivos JavaScript y TypeScript nuevos o modificados respecto de `HEAD`.
- `pnpm run fmt` aplica el formato a esos archivos completos con finales CRLF. Revisá el diff antes de agregarlos al commit.
- `pnpm run cobertura` ejecuta las pruebas y exige un 100 % de cobertura de líneas y funciones en los módulos medidos por Bun. Los archivos que las pruebas no cargan quedan fuera de ese porcentaje. Guarda el informe local en `coverage/lcov.info`.
- `pnpm run verificar` ejecuta en paralelo el análisis y las pruebas con cobertura.

En una copia nueva sin otros hooks, ejecutá `git config --local core.hooksPath .githooks` una vez. Antes de cada commit, Git revisa el código y el formato de los archivos preparados sin modificarlos. Si ya tenés hooks, integrá `.githooks/pre-commit` en el flujo existente.

GitHub Actions comprueba el formato de los archivos del envío o de la solicitud de cambios. En ejecuciones sin una referencia anterior, revisa el último commit.

Requisitos de desarrollo: Node.js 24 o posterior y Git. No hay paquetes que instalar.

```sh
git clone https://github.com/GermanBartoli/gallerypro.git
cd gallerypro
pnpm test
pnpm run build
```

1. Abrí `chrome://extensions` y activá **Modo de desarrollador**.
2. Elegí **Cargar descomprimida** y seleccioná la carpeta `dist` del proyecto.
3. Abrí o recargá [Google Fotos](https://photos.google.com/).
4. Pulsá el botón **GalleryPRO**, a la izquierda de «+», para abrir el panel lateral. Dentro, pulsá **Analizar biblioteca**.
5. Elegí álbum, tipo y fechas. Activá **Aplicar filtros en Google Fotos** o abrí la galería. Cerrá el panel desde la cabecera nativa de Chrome para recuperar el ancho.
6. Usá la flechita junto al menú izquierdo para ocultarlo o mostrarlo. En la galería podés ordenar, ajustar miniaturas y navegar con flechas, Inicio y Fin; Enter abre el original.
7. Al abrir una foto en la misma pestaña, el panel muestra sus álbumes después del análisis. El tema acompaña a Google Fotos.

La versión 0.3.0 añade el permiso `sidePanel`. Tras actualizar, recargá la extensión y Google Fotos. La integración nativa de Chrome está pendiente de prueba manual completa; por eso esta Release es preliminar.

En Windows, `pnpm run package` genera `releases/gallerypro-0.3.0.zip`. Para instalar desde el ZIP, descomprimilo y seleccioná esa carpeta mediante **Cargar descomprimida**. No se utiliza un instalador de Windows.

## Cómo se interpretan los resultados

| Estado | Significado |
| --- | --- |
| Con álbum | Coincidencia comprobada por identificador de foto o clave compartida entre biblioteca y álbum |
| Pendiente | Aún no se completaron todas las lecturas; no equivale a una foto sin álbum |
| Sin álbum | El análisis terminó y no encontró la foto en los álbumes accesibles analizados |

La galería no muestra resultados definitivos durante un análisis parcial, cancelado o fallido. Si un álbum no puede leerse, el análisis queda incompleto.

## Límites de esta versión

- **Integración experimental:** utiliza consultas de lectura no documentadas de la web de Google Fotos. Google puede cambiarlas sin aviso. La [API oficial](https://developers.google.com/photos/support/updates) no permite analizar una biblioteca existente completa.
- El alcance es la biblioteca principal. No analiza archivo, papelera ni carpeta privada. Los filtros permiten elegir fotos, videos o ambos.
- Se incluyen los álbumes compartidos presentes en tu colección. Un enlace compartido no incorporado a ella, o contenido sin acceso, no puede considerarse analizado.
- La cuadrícula de Google Fotos es virtual: para conservar su desplazamiento, el filtro mantiene el espacio de las miniaturas ocultas. La galería ofrece una vista compacta sin esos espacios.
- Los resultados son una fotografía del momento del análisis. Después de modificar álbumes, usá **Actualizar análisis**.
- Los cambios de cuenta descartan el índice y cancelan el trabajo pendiente. Recargar o cerrar la pestaña también borra los resultados.
- Las bibliotecas grandes pueden tardar varios minutos. Las solicitudes son secuenciales y no se reintentan de forma ilimitada.
- No está publicada en Chrome Web Store ni es un producto oficial de Google.

## Privacidad

Los identificadores y miniaturas se procesan en la pestaña, en memoria. Solo se guarda la preferencia de ocultar fotos. No hay servidor propio, telemetría ni claves configuradas por el usuario. Las solicitudes y las miniaturas se obtienen directamente de Google con la sesión existente. Ver [privacidad](docs/privacidad.md).

## Estructura

```text
src/core/          Clasificación y análisis paginado
src/integration/   Adaptador de lectura para Google Fotos
src/content/       Panel, filtro reversible y preferencias
src/gallery/       Galería paginada en un diálogo
assets/            Iconos
tests/             Pruebas con datos ficticios
scripts/           Compilación y ZIP
docs/              Arquitectura, privacidad y verificación
.github/workflows/ Validación automática
```

## Desarrollo

`pnpm run build` valida la sintaxis y genera la extensión. El comando `pnpm run package` crea el ZIP en Windows. GitHub Actions valida pruebas y compilación, y guarda un artefacto instalable.

Ver [arquitectura](docs/arquitectura.md), [verificación](docs/verificacion.md) y [cómo contribuir](CONTRIBUTING.md).

## Licencia y créditos

Licencia MIT. El adaptador utiliza información del protocolo contrastada con [Google Photos Toolkit](https://github.com/xob0t/Google-Photos-Toolkit). Se conservan sus avisos MIT en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Mapa del repositorio

- [package.json](<package.json>)
- [CONTRIBUTING.md](<CONTRIBUTING.md>)
- [LICENSE](<LICENSE>)
- [docs/arquitectura.md](<docs/arquitectura.md>)
- [docs/privacidad.md](<docs/privacidad.md>)
- [docs/verificacion.md](<docs/verificacion.md>)

## Autoría de esta documentación

Repositorio mantenido por [Germán Bartoli](https://github.com/GermanBartoli). Guía revisada y actualizada con **Codex**, coautor de esta actualización documental. Los autores, colaboradores, licencias y recursos de terceros conservan sus créditos originales.

Los commits de esta revisión incluyen `Co-authored-by: Codex <noreply@openai.com>`; esta atribución no modifica la autoría del historial anterior.

<!-- firma-german-bartoli -->
<p align="center">
  <a href="https://germanbartoli.pages.dev/">
    <img src="docs/autor/german-bartoli.webp" alt="German Bartoli — Developer" width="96" height="96" /><br />
    Hecho por Germán Bartoli · Ver portfolio
  </a>
</p>

## Guías y comunidad

[Guía de uso](GUIA_DE_USO.md) · [Preguntas frecuentes](PREGUNTAS_FRECUENTES.md) · [Cómo colaborar](CONTRIBUTING.md) · [Código de conducta](CODE_OF_CONDUCT.md)
