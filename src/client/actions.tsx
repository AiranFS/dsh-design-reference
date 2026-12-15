import * as React from 'react'
import { errorText, useLabels } from './language'
import type { Entry, GalleryApi, Preference, Status, Update } from './api'

type ActionsProps = {
  api: GalleryApi
  selected?: Entry
  status: Status
  workspace: string
  onWorkspace: (name: string) => void
  refresh: () => void
}

export function Actions({ api, selected, status, workspace, onWorkspace, refresh }: ActionsProps) {
  const { lang, t, message: translate, errorLabel } = useLabels()
  const [tab,setTab]=React.useState<'project'|'index'>('project')
  const id=React.useId()
  const [commit, setCommit] = React.useState('')
  const [previous, setPrevious] = React.useState('')
  const [checked, setChecked] = React.useState<Update>()
  const [message, setMessage] = React.useState<'saved' | 'cleared' | 'applied' | 'restored' | ''>('')
  const [error, setError] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [saved, setSaved] = React.useState<Preference | undefined>()
  const preference = saved === undefined ? status.preference : saved
  const versions = (status.versions || []).filter(version => version.indexId !== status.indexId)
  const changes = ['added','modified','removed','licenseChanged'] as const
  async function perform(run: () => Promise<void>) {
    setBusy(true); setMessage(''); setError('')
    try { await run() } catch (err) { setError(errorText(err)) } finally { setBusy(false) }
  }
  function save(slug?: string) {
    const path = workspace.trim()
    if (!path) return
    perform(async () => {
      const value = await api.preference(slug ? { workspace:path, action:'set', slug } : { workspace:path, action:'clear' })
      setSaved(value)
      setMessage(value ? 'saved' : 'cleared')
      refresh()
    })
  }
  function update(args: Parameters<GalleryApi['update']>[0]) {
    perform(async () => {
      setChecked(undefined)
      const result = await api.update(args)
      if (args.action === 'check') {
        setChecked(result)
      } else {
        setMessage(args.action === 'apply' ? 'applied' : 'restored')
        setPrevious(''); setSaved(undefined); refresh()
      }
    })
  }
  return <div className="dr-settings" aria-busy={busy}>
    <div className="dr-tabs" role="tablist" aria-label={t('title')}>
      {(['project','index'] as const).map(key=><button type="button" role="tab" key={key} id={id+key}
        aria-selected={tab===key} aria-controls={id+key+'-panel'} tabIndex={tab===key?0:-1}
        onClick={()=>{setTab(key);setMessage('');setError('')}} disabled={busy}
        onKeyDown={ev=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(ev.key))return
          ev.preventDefault()
          const next=ev.key==='Home'?'project':ev.key==='End'?'index':key==='project'?'index':'project'
          const button=document.getElementById(id+next);button?.click();button?.focus()
        }}>{t(key)}</button>)}
      <span className="dr-muted">{tab==='project' ? (workspace.trim() && (preference?.name || preference?.slug)) : status.commit?.slice(0,8)}</span>
    </div>
    <div role="tabpanel" id={id+'project-panel'} aria-labelledby={id+'project'} hidden={tab!=='project'}>
      <div className="dr-controls">
        <label>{t('workspace')}<input disabled={busy} value={workspace} placeholder={t('pathHint')} onChange={event => {
          setSaved(undefined); setMessage(''); setError(''); onWorkspace(event.target.value)
        }} /></label>
        <button disabled={busy || !workspace.trim() || !selected} onClick={() => save(selected?.slug)}>{t('set')}</button>
        <button disabled={busy || !workspace.trim()} onClick={() => save()}>{t('clear')}</button>
      </div>
      <p className="dr-muted">{selected && <>{t('selected')} · {selected.name} — </>}{t('ranking')}</p>
    </div>
    <div role="tabpanel" id={id+'index-panel'} aria-labelledby={id+'index'} hidden={tab!=='index'}>
      <div className="dr-controls">
        <label>{t('commit')}<input disabled={busy} value={commit} placeholder={t('commitHint')} onChange={event => {
          setCommit(event.target.value); setChecked(undefined); setMessage('')
        }} /></label>
        <button disabled={busy} onClick={() => update(commit.trim() ? { action:'check', commit:commit.trim() } : { action:'check' })}>{t('check')}</button>
        <button disabled={busy || !checked?.commit || checked.changed === false}
          onClick={() => checked?.commit && update({ action:'apply', commit:checked.commit })}>{t('apply')}</button>
      </div>
      {checked && <p><code>{checked.commit}</code> · {checked.changed === false ? t('current') :
        changes.map(key => t(key) + ' ' + (checked[key]?.length ?? 0)).join(' / ')}</p>}
      {checked?.changed && <details><summary>{t('changes')}</summary>
        {changes.map(key => checked[key]?.length ?
          <p key={key}>{t(key)} · {checked[key]?.join(lang === 'en' ? ', ' : '、')}</p> : null)}
      </details>}
      {checked?.warnings?.map((warning, i) => <p key={i}>{translate(warning)}</p>)}
      <div className="dr-controls">
        <select aria-label={t('previous')} disabled={busy} value={previous} onChange={e => setPrevious(e.target.value)}>
          <option value="">{versions.length ? t('version') : t('noVersions')}</option>
          {versions.map(version => <option key={version.indexId} value={version.indexId}>
            {(version.commit || version.indexId).slice(0, 12)} {version.generatedAt}
          </option>)}
        </select>
        <button disabled={busy || !versions.some(v => v.indexId === previous)} onClick={() => update({ action:'rollback', indexId:previous })}>{t('rollback')}</button>
      </div>
    </div>
    {busy && <p role="status">{t('processing')}</p>}
    {error && <p role="alert">{errorLabel(error)}</p>}
    {message && <p role="status">{t(message)}{message === 'saved' && saved ? ' · ' + (saved.name || saved.slug) : ''}</p>}
  </div>
}
