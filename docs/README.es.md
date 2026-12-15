# Referencias de diseño para DSH

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

[Versión v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0)

## Instalación

Usa Node.js 24 y un perfil de DeepSeek Harness Web o Desktop con herramientas, habilidades y servidor web. Descarga el archivo .tgz de la versión v0.3.0 y ejecuta este comando en la carpeta de descarga. Si tu perfil tiene otro nombre, sustituye desktop.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

En la barra lateral, encima del espacio de trabajo, selecciona **Referencias de diseño**. La lista de paneles nativa (`sidebar.panellist`) abre la galería en el panel principal (`main`). Si la entrada aún no aparece, actualiza la interfaz y comprueba que el complemento esté activo.

## Uso

1. **Búsqueda.** Busca una marca como Linear, un estilo, un componente o un color como #5e6ad2. Filtra por etiqueta. La búsqueda es local.
2. **Ejemplo interactivo.** Abre una tarjeta y prueba las vistas Resumen, Formulario y Actividad. Los datos son ficticios y los cambios solo afectan al ejemplo. Copia los tokens de diseño y la fuente en formato JSON.
3. **Idioma.** Elige uno de los 12 idiomas de la galería o selecciona Automático para seguir el idioma de la interfaz. Los títulos y fragmentos originales conservan su idioma.
4. **Preferencias.** Para guardar una referencia, introduce la ruta absoluta del proyecto y pulsa **Usar como referencia del proyecto**. La selección solo afecta al orden de los resultados. Usa **Borrar preferencia** para quitarla.
5. **Actualización manual.** En Actualizaciones del índice, pulsa **Buscar actualizaciones**. Revisa el commit, los cambios y las licencias antes de pulsar **Aplicar actualización**. Puedes restaurar un índice anterior. El complemento se actualiza por separado.

## Fuentes

El índice inicial incluye datos extraídos de 134 referencias de [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Consulta primero la caché. **Cargar original** descarga de GitHub el documento elegido. Las comprobaciones manuales del índice también consultan GitHub. Revisa la licencia de cada fuente y los [avisos de terceros](../THIRD-PARTY.txt).
