import { earlyText, parkHref, type ParkState } from './universal'
import { useState } from 'react'
import { ArrowUpRight, RotateCcw } from 'lucide-react'
import { checklistGroups, checklistItems } from './trip-data'
import { CheckRow, PageHeading } from './ui'

export default function Checklist({ park, values, onToggle, onReset }: {
  park: ParkState; values: Record<string, boolean>; onToggle: (id: string) => void; onReset: () => void
}) {
  const [pendingOnly, setPendingOnly] = useState(false)
  const done = checklistItems.filter(item => values[item.id]).length
  const remaining = checklistItems.length - done
  return <div className="inner-page">
    <PageHeading title="出发准备" description="进度保存在当前浏览器。" />
    <div className="checklist-progress">
      <div className="checklist-summary"><strong>{done}<small> / {checklistItems.length}</small></strong>
        <span role="status">{remaining ? `还有 ${remaining} 项待完成` : '准备事项已全部完成'}</span>
        <button className="outline-button" type="button" aria-pressed={pendingOnly} onClick={() => setPendingOnly(!pendingOnly)}>只看待办</button>
      </div>
      <progress value={done} max={checklistItems.length} aria-label="准备进度" />
    </div>
    <div className="checklist-grid">{checklistGroups.filter(group => !pendingOnly || group.items.some(item => !values[item.id])).map(group => <section className="checklist-group" key={group.title}>
      <h2>{group.title} <small>{group.items.filter(item => values[item.id]).length} / {group.items.length}</small></h2>
      {group.items.filter(item => !pendingOnly || !values[item.id]).map(item => <div className="checklist-item" key={item.id}>
        <CheckRow checked={!!values[item.id]} onChange={() => onToggle(item.id)}>
          <span>{item.label}</span>{item.id === 'early' && <small>{earlyText(park)}</small>}{'detail' in item && <small>{item.detail}</small>}
        </CheckRow>
        {item.id === 'universal-plan' && <a className="text-link checklist-link" href={parkHref}>打开现场助手 <ArrowUpRight size={14} /></a>}
        {'url' in item && typeof item.url === 'string' && <a className="text-link checklist-link" href={item.url} target="_blank" rel="noreferrer">故宫官方购票 <ArrowUpRight size={14} aria-hidden="true" /></a>}
      </div>)}
    </section>)}</div>
    <div className="reset-section">
      <button type="button" className="outline-button" onClick={() => {
        if (window.confirm('恢复默认方案？此操作会清除当前浏览器中的消费记录、点菜记录、备注和时间调整，并重置行程进度、准备清单、故宫导览进度及 Citywalk 方案。')) onReset()
      }}><RotateCcw size={15} aria-hidden="true" />重置全部旅行记录</button>
    </div>
  </div>
}
