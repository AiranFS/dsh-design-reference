[简体中文](../README.md) · [English](README.en.md)

# Referencias de diseño para DSH

Explora 134 referencias sin conexión en **DeepSeek Harness**. Compara paletas, tipografías y espaciados. Copia los valores y el enlace a la fuente en formato JSON para tu sitio web, aplicación o presentación.

![Galería con resultados de búsqueda, una paleta y un ejemplo de diseño](gallery.png)

## Inicio rápido

Usa Node.js 24 y un perfil de DSH Web o Desktop con las herramientas, las habilidades y el servidor web activados. Sustituye `desktop` por el nombre de tu perfil en los comandos.

### Instalar una versión publicada

Descarga el archivo `.tgz` de la [última versión publicada](https://github.com/AiranFS/dsh-design-reference/releases/latest). En la carpeta de descargas, usa el nombre exacto del archivo. Para la versión 0.2.0, ejecuta este comando.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

Si tu perfil requiere activación manual, activa el complemento en **Plugins** y actualiza la interfaz de DSH.

### Explorar la galería en la versión de desarrollo 0.3.0

1. En la barra lateral de DSH, selecciona **Referencias de diseño**, justo encima de los espacios de trabajo. La galería se abre en una página propia del área principal.
2. Busca **Linear** o `#5e6ad2`. Al seleccionar una tarjeta, su estilo se aplica a toda la galería. También puedes seguir el tema de DSH o elegir el modo claro u oscuro. El chat, la barra lateral y el tema global se mantienen intactos.
3. Empieza con el ejemplo compacto. Despliega los gráficos, el formulario y la lista para comparar los estilos. El modo de fondo de pantalla solo muestra el efecto de cristal esmerilado semitransparente si DSH ya tiene una imagen de fondo. Puedes volver a un fondo de color sólido en cualquier momento.
4. Copia los valores en formato JSON o abre una sección del archivo `DESIGN.md` original. Consulta primero la caché y descarga la fuente desde GitHub cuando la necesites. Si guardas una preferencia para el proyecto, solo cambiará el orden de los resultados.

## Verificar e instalar la versión 0.3.0 desde el código fuente

Necesitas Node.js 24, pnpm 11.28.5 y Chrome. Ejecuta estos comandos desde la raíz del repositorio.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Abre la dirección local que aparece en la terminal. Detén el servidor de vista previa con Ctrl+C y luego crea e instala el paquete local.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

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
