import { build } from 'esbuild'
import { mkdir,copyFile } from 'node:fs/promises'
await mkdir('lib',{recursive:true})
await copyFile('node_modules/yaml/LICENSE','lib/YAML-LICENSE.txt')
await build({entryPoints:['src/host/index.js'],outfile:'lib/index.js',bundle:true,platform:'node',format:'esm',target:'node24',banner:{js:"import {createRequire} from 'node:module';const require=createRequire(import.meta.url);"}})
await build({entryPoints:['src/client/index.tsx'],outfile:'lib/client.js',bundle:true,platform:'browser',format:'cjs',jsx:'automatic',target:'es2022',
  loader:{'.css':'text'},external:['react','react-dom','@deepseek-ai/*'],
  banner:{js:'window.__ModuleLoader__.load({id:"dsh-design-reference",factory(require){const module={exports:{}};const exports=module.exports;'},
  footer:{js:'return module.exports;}});'}})
