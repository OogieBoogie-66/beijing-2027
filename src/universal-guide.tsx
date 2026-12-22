import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, ChevronRight, Map, X, Luggage, Clock3 } from 'lucide-react'
import { universalPhoto } from './editorial-stay-media'
import { PlaceMapLink } from './places'
import { placeById } from './places-data'
import { beijingTime, type TripState } from './state'
import { checklistItems, hotels } from './trip-data'
import { CheckRow, Disclosure } from './ui'
import { parkPhotos } from './universal-photos'
import {
  completionKey,
  decisions,
  earlyText,
  experiences,
  landIds,
  lands,
  limits,
  parkMeals,
  preferences,
  ranks,
  resort,
  suggestions,
  verified,
  waitLevel,
  type Experience,
  type Land,
  type ParkState,
  type Rank,
} from './universal'
import './universal.css'

type Update = (change: (previous: TripState) => TripState) => void
const sections = { next: '现场', rides: '项目', worlds: '七区', shows: '演出', meals: '吃饭', exit: '离园' }
const officialApp = 'app-miniprogram-download'
function Official({ path, children }: { path: string; children: ReactNode }) {
  return (
    <a href={resort + path} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}
function jump(id: string) {
  const section = document.getElementById('park-' + id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({ block: 'start' })
}
function ParkNavigation() {
  const [current, setCurrent] = useState('next')
  useEffect(() => {
    const targets = Object.keys(sections).map(id => document.getElementById('park-' + id)!)
    function highlightSection() {
      const active = targets.filter(section => section.getBoundingClientRect().top <= 100).at(-1)
      setCurrent(active?.id.slice(5) ?? 'next')
    }
    highlightSection()
    window.addEventListener('scroll', highlightSection, { passive: true })
    return () => window.removeEventListener('scroll', highlightSection)
  }, [])
  return (
    <nav aria-label="环球影城指南">
      {Object.entries(sections).map(([id, label]) => (
        <button key={id} aria-current={current === id ? 'location' : undefined} onClick={() => jump(id)}>
          {label}
        </button>
      ))}
    </nav>
  )
}

function Photo({ name }: { name: keyof typeof parkPhotos }) {
  const photo = parkPhotos[name]
  return (
    <figure>
      <img loading="lazy" src={import.meta.env.BASE_URL + 'images/universal/' + name + '.webp'} alt={photo.alt} />
      <figcaption>
        <a href={photo.url} target="_blank" rel="noreferrer">
          {photo.author}
        </a>{' '}
        ·{' '}
        <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
          {photo.license}
        </a>
      </figcaption>
    </figure>
  )
}
function waitText(ride: Experience, park: ParkState, now: number) {
  if (ride.id === 'valley') return '自由漫步'
  const wait = park.waits[ride.id]
  if (!wait) return ride.show ? '场次待确认' : '查看官方实时等待时间'
  const recorded = beijingTime(new Date(wait.at))
  const level = waitLevel(ride, park, now)
  return (
    '手记 ' +
    (level === '未知' ? recorded.date.slice(5) + ' ' : '') +
    recorded.time +
    ' · ' +
    wait.minutes +
    ' 分钟 · ' +
    (level === '未知' ? '已过期' : level)
  )
}
function RideSheet({
  ride,
  state,
  update,
  now,
  close,
}: {
  ride: Experience
  state: TripState
  update: Update
  now: number
  close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { park } = state
  const rank = park.priorities[ride.id] ?? ride.rank
  const key = completionKey(ride.id)
  const status = state.completed[key] ? '已体验' : (park.flags[ride.id] ?? '未体验')
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  function dismiss() {
    const sheet = dialog.current!
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sheet.close()
      return
    }
    const motion = sheet.animate([{ opacity: 1 }, { opacity: 0, translate: '0 10px' }], 140)
    motion.onfinish = () => sheet.close()
  }
  const rideGuide = ride.guide
  const hasEffects = !['hippogriff', 'jurassic-flyers'].includes(ride.id)
  return (
    <dialog ref={dialog} className="park-sheet" aria-labelledby="ride-name" onClose={close} onCancel={event => { event.preventDefault(); dismiss() }}>
      <header>
        <span>{lands[ride.land].name}</span>
        <button aria-label="关闭项目" onClick={dismiss}>
          <X size={21} />
        </button>
      </header>
      <h2 id="ride-name">{ride.name}</h2>
      <p className="park-meta">
        {ride.kind} · {ride.id === 'meet' ? '地点待核实' : ride.indoor ? '室内' : '室外'} · 刺激{ride.intensity} ·
        眩晕风险{ride.dizzy}
      </p>
      <p>{ride.story}</p>
      <p className="park-meta">
        沉浸感
        {ride.rank === 'S' && ride.id !== 'decepticoaster' ? '突出' : ride.rank === 'C' ? '轻松观景' : '较强'} ·
        天气影响{ride.id === 'meet' ? '待核实' : ride.indoor ? '较小' : '较大'}
      </p>
      <div className="ride-status">
        {(['已体验', ...decisions] as const).map((flag) => (
          <button
            key={flag}
            aria-pressed={status === flag}
            onClick={() => {
              update((old) => {
                const flags = { ...old.park.flags }
                if (flag === '已体验' || flag === status) delete flags[ride.id]
                else flags[ride.id] = flag
                return {
                  ...old,
                  completed: { ...old.completed, [key]: flag === '已体验' && flag !== status },
                  park: { ...old.park, flags },
                }
              })
            }}
          >
            {flag}
          </button>
        ))}
      </div>
      <small role="status">{status} · 再点取消，停运由你手动标记和解除</small>
      {ride.id !== 'valley' && (
        <form
          className="park-wait"
          onSubmit={(event) => {
            event.preventDefault()
            const input = event.currentTarget.querySelector('input')!
            const minutes = input.valueAsNumber
            const at = Date.now()
            const clear = !input.value
            update((old) => {
              const waits = { ...old.park.waits }
              if (clear) delete waits[ride.id]
              else waits[ride.id] = { minutes, at }
              return { ...old, park: { ...old.park, waits } }
            })
          }}
        >
          <label>
            排队手记
            <input
              aria-label="等待分钟"
              type="number"
              inputMode="numeric"
              min="0"
              max="1440"
              step="1"
              placeholder="分钟"
              defaultValue={park.waits[ride.id]?.minutes}
            />
          </label>
          <button className="park-primary">保存</button>
          <small role="status">
            {park.waits[ride.id] ? (
              waitText(ride, park, now) + ' · 留空保存可清除'
            ) : (
              <Official path={officialApp}>查看官方实时等待时间</Official>
            )}
          </small>
        </form>
      )}
      <div className="park-safety">
        <h3>{rideGuide ? '乘坐前确认' : '体验前确认'}</h3>
        <p>{ride.safety}</p>
        {rideGuide && (
          <>
            <p>
              {ride.locker
                ? '手机、帽子、眼镜等零散物品须寄存或交给不乘坐的同伴。'
                : '请收好零散物品，或交给不乘坐的同伴保管。'}
            </p>
            <p>
              有心脏病史、血压异常、背颈病史、孕期、易晕动或眩晕、无法自行坐直者请勿乘坐。
              {hasEffects && '频闪或烟雾敏感者请勿乘坐。'}近期手术、肢体支撑和约束装置要求请逐项核对官方说明。
            </p>
          </>
        )}
        <div>
          <Official path={ride.path}>官方介绍</Official>
          {(rideGuide || (ride.show && ride.id !== 'meet')) && (
            <Official
              path={
                rideGuide ? 'accessibility-info/' + rideGuide : ride.path.replace('show/', 'accessibilityinfo/')
              }
            >
              完整安全要求
            </Official>
          )}
        </div>
      </div>
      <label className="ride-rank">
        我的优先级
        <select
          value={rank}
          onChange={(event) => {
            const nextRank = event.target.value as Rank
            update((old) => ({
              ...old,
              park: { ...old.park, priorities: { ...old.park.priorities, [ride.id]: nextRank } },
            }))
          }}
        >
          {ranks.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <p>
        初始 {ride.rank} 级 · 建议等候 ≤ {limits[rank][0]} 分钟，超过 {limits[rank][1]}{' '}
        分钟通常先放一放。体验标签与阈值均为个人判断。
      </p>
      <p>
        {ride.show
          ? '元旦场次、时长、冬季运营及入场截止待确认。按官方提示提前候场。'
          : '元旦运营、提前入园范围与体验时长待确认。'}
        {!ride.indoor && '露天活动易受风雪影响。'}资料核对于 {verified}。
      </p>
      {ride.photo && <Photo name={ride.photo} />}
      <button className="park-primary" onClick={dismiss}>
        返回攻略
      </button>
    </dialog>
  )
}

export default function UniversalGuide({ state, update, now }: { state: TripState; update: Update; now: Date }) {
  const { park } = state
  const [detail, setDetail] = useState<Experience>()
  const opening = park.opening
  const indoors = park.indoors
  const [lastDone, setLastDone] = useState<Experience>()
  const stamp = Date.now()
  const local = beijingTime(now)
  const leaving = local.date === '2027-01-01' && local.time >= '16:00'
  const picks = suggestions(state, stamp)
  const rank = (ride: Experience) => park.priorities[ride.id] ?? ride.rank
  const core = experiences.filter((ride) => ride.rank === 'S')
  function changePark(fields: Partial<ParkState>) {
    update((old) => ({ ...old, park: { ...old.park, ...fields } }))
  }
  function mark(ride: Experience, done: boolean) {
    const key = completionKey(ride.id)
    update((old) => ({ ...old, completed: { ...old.completed, [key]: done } }))
    setLastDone(done ? ride : undefined)
  }
  function row(ride: Experience) {
    const status = state.completed[completionKey(ride.id)] ? '已体验' : park.flags[ride.id]
    return (
      <button type="button" className="park-row" data-status={status} key={ride.id} onClick={() => setDetail(ride)}>
        <b>{rank(ride)}</b>
        <span>
          {ride.name}
          <small>
            {ride.kind} · <span>{status ?? waitText(ride, park, stamp)}</span>
          </small>
        </span>
        {status === '已体验' ? <Check size={18} /> : <ChevronRight size={17} />}
      </button>
    )
  }
  return (
    <div className="park">
      <header className="park-top">
        <a href="#itinerary/day-02">
          <ArrowLeft size={16} /> DAY 02 行程
        </a>
        <Official path="map">
          <Map size={16} />
          官方地图
        </Official>
      </header>
      <div className="park-hero">
        <picture>
          <source media="(max-width:680px)" srcSet={import.meta.env.BASE_URL + universalPhoto.mobileSrc} />
          <img src={import.meta.env.BASE_URL + universalPhoto.src} alt={universalPhoto.alt} fetchPriority="high" />
        </picture>
        <div>
          <p>JAN 01, 2027　/　周五 · 元旦</p>
          <h1>UNIVERSAL</h1>
          <h2>电影世界的一日冒险</h2>
          <em>One Day. Seven Worlds.</em>
          <button onClick={() => jump('next')}>
            接下来玩什么 <ArrowDown size={17} />
          </button>
        </div>
      </div>
      <ParkNavigation />
      <section id="park-next" tabIndex={-1}>
        <div className="park-heading">
          <h2>接下来玩什么</h2>
          <Official path={officialApp}>官方 App / 小程序</Official>
        </div>
        {leaving && (
          <button className="park-evening" onClick={() => jump('exit')}>
            <Luggage size={18} /> 离园前记得回诺金取行李 <ChevronRight size={16} />
          </button>
        )}
        <div className="park-hours">
          <Official path="park-schedule">
            营业 {park.open || '待确认'}
            {park.close ? ' – ' + park.close : park.open ? ' – 待确认' : ''}
            {(park.open || park.close) && ' · 手记'}
          </Official>
          <button onClick={() => jump('check')}>
            {earlyText(park)} <ChevronRight size={14} />
          </button>
        </div>
        <label className="park-select">
          当前区域
          <select value={park.area} onChange={(e) => changePark({ area: e.target.value as Land | '' })}>
            <option value="">未选择 · 全园比较</option>
            {landIds.map((id) => (
              <option key={id} value={id}>
                {lands[id].name}
              </option>
            ))}
          </select>
        </label>
        <div className="park-choices">
          {preferences.map((pref) => (
            <button
              key={pref}
              aria-pressed={park.preference === pref}
              onClick={() => changePark({ preference: pref })}
            >
              {pref}
            </button>
          ))}
        </div>
        <div className="park-filters">
          <label>
            <input type="checkbox" checked={indoors} onChange={(e) => changePark({ indoors: e.target.checked })} />
            只看室内
          </label>

          <label className="park-select">
            开局
            <select
              aria-label="提前入园已确认项目"
              value={opening}
              onChange={(e) => changePark({ opening: e.target.value })}
            >
              <option value="">常规游玩</option>
              <option value="limited">提前入园 · 无合适项目</option>
              {experiences
                .filter((ride) => ride.guide)
                .map((ride) => (
                  <option key={ride.id} value={ride.id}>
                    我已核实 · {ride.name}
                  </option>
                ))}
            </select>
          </label>
        </div>
        {opening && (
          <p className="park-note">
            {opening === 'limited'
              ? '按允许范围短逛或拍照，等正式开园再选核心项目。'
              : '只考虑你核实的提前入园项目。正式开园后切回常规游玩。'}
          </p>
        )}
        {core.every((ride) => waitLevel(ride, park, stamp) === '暂缓') && (
          <p className="park-callout">四项核心都超出建议等待。先就近看演出或休息，不必一直换队。</p>
        )}
        {lastDone && state.completed[completionKey(lastDone.id)] && (
          <div className="park-undo" role="status">
            {lastDone.name} · 已体验<button onClick={() => mark(lastDone, false)}>撤销</button>
          </div>
        )}
        {opening && opening !== 'limited' && (
          <button className="park-link" onClick={() => changePark({ opening: '' })}>
            回到常规游玩
          </button>
        )}
        <div className="park-picks">
          {picks.map((ride, i) => (
            <article key={ride.id}>
              <button className="park-pick" onClick={() => setDetail(ride)}>
                <small>
                  {i === 0
                    ? '优先考虑'
                    : i === 1 && ride.land === picks[0].land
                      ? '同区备选'
                      : i === 2 && ride.indoor
                        ? '室内备选'
                        : '顺路再看'}{' '}
                  · {rank(ride)} 级　{lands[ride.land].name}
                </small>
                <strong>
                  {ride.name} <ChevronRight size={17} />
                </strong>
                <span>
                  {opening
                    ? '你已核实提前开放'
                    : park.area === ride.land
                      ? '就在所选区域'
                      : park.area && lands[park.area].near.includes(ride.land)
                        ? '邻区可比较'
                        : park.area
                          ? '跨区先看路程'
                          : rank(ride) === 'S'
                            ? '未体验的核心项目'
                            : '换一种体验'}{' '}
                  · {ride.kind}
                </span>
                <span>
                  <Clock3 size={14} /> {waitText(ride, park, stamp)}
                </span>
              </button>
              <button
                className="park-done"
                aria-label={'标记已体验 ' + ride.name}
                onClick={() => mark(ride, true)}
              >
                <Check size={18} />
                已体验
              </button>
            </article>
          ))}
        </div>
        {!picks.length && opening !== 'limited' && (
          <p className="park-callout">没有符合条件的候选。先休息或就近用餐，检查停运记录、等待时间和筛选条件。</p>
        )}
        <div className="park-tools">
          <Official path="map">官方园区地图</Official>
          <button onClick={() => jump('strategy')}>
            排队取舍 <ArrowDown size={14} />
          </button>
        </div>
        <p className="park-note">
          候选不代表已开放。点项目看限制、记排队或标停运。手记满 30
          分钟退出比较，均为北京时间。偏好不能判断是否适乘。
        </p>
      </section>
      <section id="park-rides" tabIndex={-1}>
        <h2>项目速查</h2>
        <p>两人可以分开选。点开项目查看安全要求、调整个人级别或恢复已跳过的项目。</p>
        <p className="park-headline">四项核心 · 初始推荐</p>
        <div className="park-core">{core.map(row)}</div>
        <p className="park-headline">顺路体验</p>
        {experiences.filter((ride) => !ride.show && ride.rank !== 'S').map(row)}
        <button className="park-link" onClick={() => jump('shows')}>
          演出与角色互动 <ArrowDown size={15} />
        </button>
      </section>
      <section id="park-strategy" tabIndex={-1}>
        <h2>从诺金出发</h2>
        <p>
          两位成人 · 套餐 4 个提前入园名额，本次计划用 2
          个。简单早餐后退房，行李寄在诺金。带好有效门票，向前台确认贵宾体验入口、安检路线与核验凭证。
        </p>
        <p>
          酒店公布的礼遇为最多提前一小时，只适用于指定范围。实际时刻、可进入区域和项目仍待核实。核验异常先问工作人员，再按正式开园安排。
        </p>
        <Official path="hotels/nuo-resort">诺金礼遇说明</Official>
        <ol className="park-plan">
          <li>
            <b>城堡先开放</b>先去禁忌之旅，看走廊和教室。出来再看鹰马的队，短逛街景或转向另一项已开放的核心体验。
          </li>
          <li>
            <b>其他核心先开放</b>从开放清单选一个顺路的项目。不为等城堡错过低客流窗口，购物与长时间拍照留到稍后。
          </li>
          <li>
            <b>只开放少量区域</b>在允许范围轻松逛，到正式开放再前往目标区，不越过管控线。
          </li>
        </ol>
        <Disclosure title="排多久值得等" meta="个人参考，非官方预测">
          <table>
            <thead>
              <tr>
                <th>级别</th>
                <th>优先</th>
                <th>权衡</th>
                <th>暂缓</th>
              </tr>
            </thead>
            <tbody>
              {ranks.map((r) => (
                <tr key={r}>
                  <th>{r}</th>
                  <td>≤ {limits[r][0]}</td>
                  <td>
                    {limits[r][0] + 1}–{limits[r][1]}
                  </td>
                  <td>＞ {limits[r][1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>单位为分钟。S 核心、A 高价值补充、B 看兴趣、C 顺路。C 只表示不值得专门折返。未知等待不按零计算。</p>
          <p>
            同区优先，倾向短队与所选偏好，再看个人级别。跨区先确认步行、候场和剩余时间。快闭园时，若只剩最想体验的一项且仍收客，长队也可考虑。
          </p>
        </Disclosure>
        <Disclosure title="人多、停运或走累了">
          <p>
            核心都排长队时不默认买优速通。就近吃饭或看一场演出，休息后复查。室外停运点开项目标记，切到只看室内，确认恢复后再解除。
          </p>
          <p>正午前后按饥饿感吃饭，下午补漏，天黑再看街景。体力下降时减少跨区，两人都不想排就直接结束。</p>
        </Disclosure>
      </section>
      <section id="park-worlds" tabIndex={-1}>
        <div className="park-heading">
          <h2>七大电影世界</h2>
          <Official path="map">官方地图</Official>
        </div>
        <p>入口看好莱坞，先选一侧再顺路往前。邻区仅表示方位关系，实际通道看现场指示。</p>
        <div className="park-worlds">
          {landIds.map((id, i) => {
            const land = lands[id]
            return (
              <article key={id}>
                <Photo name={id} />
                <div>
                  <small>
                    0{i + 1}　/　邻区 · {land.near.map((n) => lands[n as Land].name).join(' · ')}
                  </small>
                  <h3>{land.name}</h3>
                  <p>{land.text}</p>
                  <p className="park-meta">
                    {experiences
                      .filter((ride) => ride.land === id)
                      .map((ride) => ride.name)
                      .join(' / ')}
                  </p>
                  <button
                    className="park-link"
                    onClick={() => {
                      changePark({ area: id, opening: '' })
                      jump('next')
                    }}
                  >
                    在这里选下一项 <ArrowUpRight size={15} />
                  </button>
                  <Official path={'themelands/' + land.slug}>景区介绍</Official>
                </div>
              </article>
            )
          })}
        </div>
      </section>
      <section id="park-shows" tabIndex={-1}>
        <h2>给演出留一场</h2>
        <p>
          想坐下看舞台就选不可驯服，想看实景特技先查水世界。以下元旦场次、时长、冬季开放及候场截止均待确认。只挑一场也足够。
        </p>
        {experiences.filter((ride) => ride.show).map(row)}
        <div className="park-season">
          <small>2026.11.20 — 2027.01.03</small>
          <h3>冬季假日 · 天黑再看城堡</h3>
          <p>
            官方活动期覆盖元旦。若当晚安排「霍格沃茨城堡圣诞魔法庆典」，可在魔法世界户外看投影与灯光。另有冬季舞台剧《最棒的礼物》和环球流行乐冬季假日限定版。
          </p>
          <p>
            当日是否上演、具体位置、时长与场次待确认。候场前比较下一项的等待时间，给步行和入场留余量。巡游另查当天公告。
          </p>
          <Official path="2026winter">官方冬季活动</Official>
        </div>
        <Official path="map?content_type=show&type=list">查看官方演出</Official>
      </section>
      <section id="park-meals" tabIndex={-1}>
        <h2>在附近吃一顿</h2>
        <p>
          早餐简单吃，午餐不必等到整点。先看排队与室内座位，再看菜单。下列为官网列出的餐品，元旦供应、价格和营业时段待确认。
        </p>
        {parkMeals.map(([area, name, tip, path]) => (
          <Disclosure key={name} title={name} meta={area}>
            <p>{tip}</p>
            <Official path={path}>官方餐饮介绍</Official>
          </Disclosure>
        ))}
      </section>
      <section id="park-exit" tabIndex={-1}>
        <h2>夜色与离园</h2>
        <p>
          看亮灯后的城堡剪影，或沿好莱坞街景走向出口。灯光秀、巡游和节庆活动需另查。先问停止排队时间，不为赶嘉宾轩或晚餐提前走。
        </p>
        <div className="park-depart">
          <Luggage size={26} />
          <h3>先回诺金取行李</h3>
          <p>
            晚餐灵活安排，园内或离园后的城市大道都可以。凭寄存凭证取回行李，核对件数，再打车到东方君悦办理入住。
          </p>
          {['nuo', 'grand-hyatt'].map((id, i) => {
            const place = placeById.get(id)
            return (
              <div key={id}>
                <span>
                  {i === 0 ? '取行李' : '办理入住'}
                  <strong>{hotels[i].name}</strong>
                </span>
                {place && <PlaceMapLink place={place} />}
              </div>
            )
          })}
        </div>
        <a href="#itinerary/day-02/day-two-hotel-transfer">
          查看酒店换乘安排 <ArrowUpRight size={15} />
        </a>
      </section>
      <section id="park-check" tabIndex={-1}>
        <h2>出发前再确认</h2>
        <p>
          到官方日历选 2027 年 1 月 1
          日，再向诺金核实。以下为个人手记，未确认请留空，提前入园时间同步到酒店、行程和准备清单。
        </p>
        <div className="park-times">
          {(['start', 'open', 'close'] as const).map((key, i) => (
            <label key={key}>
              {['提前入园', '正式开园', '闭园'][i]}
              <input type="time" value={park[key]} onChange={(e) => changePark({ [key]: e.target.value })} />
            </label>
          ))}
        </div>
        <Official path="park-schedule">官方运营日历</Official>
        {checklistItems
          .filter((item) => ['universal', 'early', 'universal-plan', 'weather'].includes(item.id))
          .map((item) => (
            <CheckRow
              key={item.id}
              checked={!!state.checklist[item.id]}
              onChange={() =>
                update((old) => ({ ...old, checklist: { ...old.checklist, [item.id]: !old.checklist[item.id] } }))
              }
            >
              {item.label}
            </CheckRow>
          ))}
        <Disclosure title="冬季穿戴与入园物品">
          <p>
            防风外套、帽子、手套、耐走的鞋和纸巾。排室外队前看风力，夜间加层，冷了去室内。手机贴身保温，充电宝规格与携带要求出发前再核对。
          </p>
          <p>
            官方须知限制自拍杆、大于 56 × 36 × 23 cm
            的包或容器、玻璃制品、含酒精饮品、需加热加工或刺激性气味的食品等。自带饮食限个人食用，医疗等例外详见原文。
          </p>
          <Official path="ubrbasepage/ruyuanxuzhi">入园须知</Official>　
          <Official path="ubrbasepage/anquanzhinan">天气与安全</Official>
        </Disclosure>
        <p className="park-note">
          资料核对 {verified} · 官网介绍和安全页见各项目。无实时接口，元旦运营以北京环球度假区官方
          App、微信小程序和现场公告为准。
        </p>
        <small>
          封面实景 <a href={universalPhoto.sourceUrl}>{universalPhoto.author}</a> ·{' '}
          <a href={universalPhoto.licenseUrl}>{universalPhoto.license}</a>
          。照片经缩放、转码和页面裁切，拍摄时的灯光不代表元旦场次。
        </small>
      </section>
      {detail && (
        <RideSheet ride={detail} state={state} update={update} close={() => setDetail(undefined)} now={stamp} />
      )}
    </div>
  )
}
