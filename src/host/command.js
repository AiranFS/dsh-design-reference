import { packs } from '../i18n.js'

// A native command returns a text result directly. It never submits a prompt.
export function designCommand(store, lang) {
  const ui = packs[lang].ui
  const usage = '/design Linear\n/design linear.app --sections\n/design linear.app #colors\n/design linear.app @3000 --offline'
  const ok = text => ({kind:'success',text})
  const error = text => ({kind:'error',text})
  return {
    definitionId:'dsh-design-reference/design', name:'design', description:ui.title+' · '+ui.fetch,
    input:{hint:'<brand> [#section] [@offset] [--sections] [--offline]'},
    async handler({rawInput='',signal}) {
      const terms=[]
      let sectionId, offset=0, offline=false, list=false
      if (!rawInput.trim() || rawInput.trim()==='--help') return ok(usage)
      for (const word of rawInput.trim().split(/\s+/)) {
        if (word==='--offline') offline=true
        else if (word==='--sections') list=true
        else if (/^@\d+$/.test(word)) offset=Number(word.slice(1))
        else if (word.startsWith('#') && word.length>1) sectionId=word.slice(1)
        else if (/^(--|@|#)/.test(word)) return error(usage)
        else terms.push(word)
      }
      const query=terms.join(' ')
      if (!query || query.length>160 || !Number.isSafeInteger(offset)) return error(usage)
      try {
        signal?.throwIfAborted()
        const {items}=await store.search({query,limit:8})
        if (!items.length) return error(ui.empty)
        const exact=items.filter(row=>[row.slug,row.name,...(row.aliases??[])].some(s=>s.toLowerCase()===query.toLowerCase()))
        const row=items.find(item=>item.slug===query.toLowerCase()) ?? (exact.length===1 ? exact[0] : items.length===1 ? items[0] : null)
        if (!row) return ok(ui.select+'\n'+items.map(item=>'/design '+item.slug+' — '+item.name).join('\n'))
        const base='/design '+row.slug
        if (list) return ok(row.name+' · '+ui.section+'\n'+row.sections.map(s=>base+' #'+s.id+' — '+s.title).join('\n'))
        if (sectionId && !row.sections.some(s=>s.id===sectionId)) return error(ui.section+' · '+base+' --sections')
        signal?.throwIfAborted()
        const page=await store.read({slug:row.slug,sectionId,offset,limit:3000,fetch:!offline},signal)
        const cmd=base+(sectionId?' #'+sectionId:'')
        if (!page.available) return error(ui.miss+' · '+cmd)
        if (offset && !page.text) return error(ui.full+' · '+cmd)
        const next=page.nextOffset==null?'':'\n\n'+ui.nextPage+' · '+cmd+' @'+page.nextOffset+(offline?' --offline':'')
        return ok(row.name+' · '+(sectionId||ui.full)+' · '+offset+'\n'+page.sourceUrl+'\n\n'+page.text+next)
      } catch (err) {
        signal?.throwIfAborted()
        return error(ui.serviceError+' · '+ui.retry+'\n'+usage)
      }
    }
  }
}
