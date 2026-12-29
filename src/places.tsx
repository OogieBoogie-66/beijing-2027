import { useState } from 'react'
import {
  ArrowUpRight, BedDouble, Check, ChevronDown, Compass, Copy, Landmark, MapPin, Search,
  TrainFront, Utensils,
} from 'lucide-react'
import { placeCategories, places, type Place, type PlaceCategory } from './places-data'
import { parkHref } from './universal'
import { isFeaturedRestaurant } from './trip-data'
import './places.css'

const categoryIcons = {
  attraction: Landmark,
  restaurant: Utensils,
  hotel: BedDouble,
  station: TrainFront,
}

export function mapUrlForPlace(place: Pick<Place, 'name' | 'city' | 'mapName' | 'mapUrl'>) {
  if (place.mapUrl) return place.mapUrl
  const query = new URLSearchParams({
    keyword: place.mapName ?? place.name,
    city: place.city,
    callnative: '0',
  })
  return `https://uri.amap.com/search?${query}`
}

function copyWithSelection(address: string) {
  const previousFocus = document.activeElement
  const addressField = document.createElement('textarea')
  addressField.value = address
  addressField.readOnly = true
  addressField.style.position = 'fixed'
  addressField.style.opacity = '0'
  document.body.append(addressField)
  addressField.select()
  addressField.setSelectionRange(0, address.length)
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    addressField.remove()
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true })
  }
}

async function copyToClipboard(address: string) {
  if (!navigator.clipboard) return copyWithSelection(address)
  try {
    await navigator.clipboard.writeText(address)
    return true
  } catch {
    return copyWithSelection(address)
  }
}

export function PlaceMapLink({ place }: { place: Pick<Place, 'name' | 'city' | 'mapName' | 'mapUrl'> }) {
  return (
    <a
      className="place-action"
      href={mapUrlForPlace(place)}
      target="_blank"
      rel="noreferrer"
      aria-label={`在高德地图打开${place.name}（需联网）`}
    >
      导航 <ArrowUpRight aria-hidden="true" size={15} />
    </a>
  )
}

function PlaceAddressCopy({ address }: { address: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copyAddress() {
    setCopyStatus((await copyToClipboard(address)) ? 'copied' : 'failed')
  }

  return (
    <span className="place-copy-group">
      <button className="place-action" type="button" onClick={copyAddress}>
        {copyStatus === 'copied' ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
        复制地址
      </button>
      <span className="place-copy-feedback" role="status">
        {copyStatus === 'copied' && '已复制'}
        {copyStatus === 'failed' && '复制失败，可手动选择地址'}
      </span>
    </span>
  )
}

export function PlacePhones({ place }: { place: Place }) {
  return place.phones?.map((phone, index) => <a className="place-action" key={phone} href={`tel:${phone.replaceAll('-', '')}`}>{index ? '备用 ' : ''}{phone}</a>)
}

export function PlaceActions({ place }: { place: Pick<Place, 'name' | 'city' | 'mapName' | 'mapUrl' | 'address'> }) {
  return (
    <div className="place-actions">
      {place.address && <PlaceAddressCopy address={place.address} />}
      <PlaceMapLink place={place} />
    </div>
  )
}

function PlaceEntry({ place }: { place: Place }) {
  return (
    <article className="place-entry">
      <details>
        <summary className="place-entry-summary">
          <span className="place-entry-labels">
            <span className="place-entry-name">{place.name}</span>
            <span className="place-entry-meta">
              <span>{place.dates}</span><span>{place.priority}</span>
            </span>
          </span>
          <ChevronDown className="place-entry-chevron" size={15} aria-hidden="true" />
        </summary>
        <div className="place-entry-details">
          <p>{place.recommendation}</p>
          <dl>
            <div>
              <dt>地址</dt>
              <dd>
                {place.address ?? '待核实，可按地点名称导航'}
                {place.addressSource && <a className="place-address-source" href={place.addressSource} target="_blank" rel="noreferrer" aria-label={`查看${place.name}的官网地址来源`}>官网</a>}
              </dd>
            </div>
            {place.category !== 'hotel' && <div>
              <dt>费用</dt>
              <dd>{place.budget ?? '随当日安排'}</dd>
            </div>}
            <div>
              <dt>时间</dt>
              <dd>{place.hours}</dd>
            </div>
            {place.booking && <div><dt>订位</dt><dd>{place.booking}</dd></div>}
          </dl>
          <div className="place-actions">
            <PlacePhones place={place} />
            {place.address && <PlaceAddressCopy address={place.address} />}
            {place.id === 'universal' && <a className="place-action" href={parkHref}>现场助手 <ArrowUpRight size={15} /></a>}
            {isFeaturedRestaurant(place.id) && <a className="place-action" href={`#dining/${place.id}`}
              aria-label={`查看${place.name}用餐指南`}>用餐指南 <ArrowUpRight aria-hidden="true" size={15} /></a>}
          </div>
        </div>
      </details>
      <PlaceMapLink place={place} />
    </article>
  )
}

export default function Places() {
  const [category, setCategory] = useState<PlaceCategory | 'all'>('all')
  const [query, setQuery] = useState('')
  const matches = places.filter(place => (category === 'all' || place.category === category)
    && [place.name, place.mapName, place.address].some(value => value?.includes(query.trim())))
  const shownCategories = placeCategories.filter(({ id }) => matches.some(place => place.category === id))

  return (
    <section className="places-view" aria-labelledby="places-title">
      <header className="places-heading">
        <div>

          <h1 id="places-title">地点索引</h1>
        </div>
        <p className="places-map-note"><MapPin aria-hidden="true" size={15} /> 高德地图导航需联网</p>
      </header>
      <label className="place-search-field">
        <Search size={18} aria-hidden="true" />
        <input className="place-search" type="search" placeholder="搜索地点或地址" aria-label="搜索地点或地址" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <div className="places-filters" role="group" aria-label="按地点分类">
        <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
          <Compass aria-hidden="true" size={15} /> 全部
        </button>
        {placeCategories.map(({ id, label }) => {
          const CategoryIcon = categoryIcons[id]
          return (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
              <CategoryIcon aria-hidden="true" size={15} /> {label}
            </button>
          )
        })}
      </div>
      {!matches.length && <p role="status">当前分类下没有匹配地点，请换个关键词或选择全部。</p>}
      {shownCategories.map(({ id, label }) => (
        <section key={id} className="places-category" aria-labelledby={`place-category-${id}`}>
          <h2 id={`place-category-${id}`}>{label}</h2>
          <div className="places-grid">
            {matches.filter((place) => place.category === id).map((place) => <PlaceEntry key={place.id} place={place} />)}
          </div>
        </section>
      ))}
    </section>
  )
}
