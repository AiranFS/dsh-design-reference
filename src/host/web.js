// Keep DSH's configured transport. Chromium sometimes serializes text in a PRE.
export function hostFetch(getWeb, native = globalThis.fetch) {
  return async (url, options={}) => {
    options.signal?.throwIfAborted()
    const web = getWeb()
    if (!web?.fetch) return native(url,options)
    const result = await web.fetch({url},options.signal)
    options.signal?.throwIfAborted()
    if (!result || typeof result !== 'object') throw Error('上游响应格式无效')
    if (result.truncated) throw Error('上游文档被截断，请稍后重试')
    if (result.statusCode !== 200) throw Error('上游响应 HTTP '+result.statusCode)
    if (typeof result.body?.content !== 'string') throw Error('上游响应格式无效')
    const {kind,content} = result.body
    const wrapped = kind === 'html' && /^\s*<html[^>]*>\s*(?:<head>[\s\S]*?<\/head>\s*)?<body[^>]*>\s*<pre\b[^>]*>([\s\S]*)<\/pre>\s*<\/body>\s*<\/html>\s*$/i.exec(content)
    if (!wrapped) return new Response(content)
    const decoded=wrapped[1].replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&')
    const response=new Response(decoded)
    response.originalCandidates=[decoded.replaceAll('\r\n','\n'),decoded.replace(/\r?\n/g,'\r\n')]
    return response
  }
}
