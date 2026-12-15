import { hostFetch } from './web.js'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { DesignReferenceStore } from '../core/index.js'
import { registerPlugin } from './plugin.js'

export const name = 'dsh-design-reference'
export const inject = ['tools','skills','webServer']
export async function apply(ctx,config={}) {
  const packageRoot = join(import.meta.dirname,'..')
  const dataDir = config.dataDir || join(process.env.DSH_HOME || join(homedir(),'.dsh'),name)
  const store = new DesignReferenceStore({dataDir,fetchImpl:hostFetch(()=>ctx.get?.('web')),packageIndexPath:join(packageRoot,'data','index.json')})
  await store.init()
  await registerPlugin(ctx,{store,packageRoot,language:config.language})
}
