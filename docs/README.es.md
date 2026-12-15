<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Compara estilos en una misma interfaz de DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Español</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#inicio-rápido">Inicio rápido</a> · <a href="#explorar-la-galería">Vista previa</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Informar de un problema</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Presentación del proyecto

Este complemento de **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)** te permite consultar 134 referencias de diseño sin conexión. La interfaz está disponible en 12 idiomas. Compara paletas de colores, tipografías y espaciados para tu sitio web, aplicación o presentación.

## Inicio rápido

### Instalar con un agente

Envía esta frase a un agente con acceso a tu equipo.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Instalación manual

Necesitas Node.js 24 y un perfil de DSH Web o Desktop con las herramientas, las habilidades y el servidor web activados.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

1. Descarga el archivo `.tgz` de la [última versión publicada](https://github.com/AiranFS/dsh-design-reference/releases/latest) y cámbiale el nombre a `dsh-design-reference.tgz`.
2. Abre una terminal en la carpeta de descargas. Si usas otro perfil, sustituye `desktop` por el nombre de tu perfil en el siguiente comando.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Si es necesario, activa el complemento en **Plugins** y actualiza la interfaz de DSH. Abre **Referencias de diseño** en la barra lateral. La posición depende de la versión instalada.

## Explorar la galería

![Resultados de búsqueda, paleta de colores y ejemplo de diseño en la galería](gallery.png)

Busca una marca como **Linear** o un código de color como `#5e6ad2`. Selecciona una tarjeta para aplicar su estilo a la galería. Despliega los gráficos, el formulario o la lista para comparar el aspecto de cada elemento.

La galería puede seguir el tema de DSH o usar el modo claro u oscuro. El fondo es translúcido de forma predeterminada. También puedes elegir el modo automático, el cristal esmerilado o un fondo opaco. Usa la barra lateral para cambiar de página.

[Linear](linear.png) · [Airbnb](airbnb.png) · [Cristal esmerilado](glass.png)

Copia los valores y el enlace a la fuente en formato JSON o consulta la sección que te interese del archivo `DESIGN.md` original. Revisa primero la caché local y descarga el texto de GitHub solo si lo necesitas. Si guardas una preferencia para el proyecto, solo cambia el orden de los resultados.

## Ajustes y lectura rápida

En **Ajustes → Referencias de diseño**, elige **Barra lateral**, **Barra de mensajes** o **Ambas**. El lector de la barra de mensajes conserva el borrador actual. Cambia de referencia con la rueda, arrastrando, con el control deslizante o las flechas arriba/abajo, y filtra entre claras y oscuras. La [vista de la barra de mensajes](composer.png) muestra este flujo.

Usa `/design Linear` para la primera página, `/design linear.app --sections` para el índice y `/design linear.app #colors` para la sección de colores. `--offline` limita la lectura a la caché. Si no está en caché, se obtiene de la fuente fijada. Sigue el comando devuelto para leer los siguientes 3.000 caracteres.

## Verificación local

Usa Node.js 24 y la versión de pnpm indicada en el campo `packageManager` de [package.json](../package.json). Las pruebas en el navegador requieren Chrome. Ejecuta estos comandos desde la raíz del repositorio.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Abre la dirección local que aparece en la terminal. Detén el servidor de vista previa con **Ctrl+C** y crea el paquete.

~~~sh
npm pack
~~~

Para instalar el paquete local, cambia el nombre del archivo generado como se indica en el inicio rápido y ejecuta el comando de instalación desde la misma carpeta.

## Estructura del repositorio

| Directorio | Contenido |
| --- | --- |
| [src/client/](../src/client/) | Galería, navegación y ejemplos |
| [src/core/](../src/core/) | Indexación, búsqueda y caché |
| [src/host/](../src/host/) | Herramientas de DSH e integración web |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Traducciones e instrucciones para el agente |
| [data/](../data/) | Índice incluido y árbol de archivos de origen |
| [scripts/](../scripts/) · [tests/](../tests/) | Vista previa, verificación del paquete y pruebas |

## Origen, cambios y licencias

El índice se basa en [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), en la revisión [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). El proyecto extrae valores de diseño, ubicaciones de secciones y datos de atribución. Añade la búsqueda local, la galería y la integración con DSH. Los documentos completos permanecen en el repositorio original.

El código del complemento se distribuye bajo la [licencia MIT](../LICENSE). Los [avisos de terceros](../THIRD-PARTY.txt) incluyen la licencia MIT de VoltAgent. Consulta las condiciones adicionales de cada fuente. Los nombres de productos y las marcas pertenecen a sus respectivos titulares.
