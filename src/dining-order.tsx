import { ArrowUpRight, ChevronDown, Minus, Plus, Trash2 } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import type { DiningDish, DiningPlan, RestaurantProfile } from './dining-content'
import {
  diningAmountCents, diningExpenseId, maxDiningAmount, maxDiningAmountLength, maxDiningDishNameLength, maxDiningQuantity,
  type DiningOrderItem, type DiningSelection,
} from './dining-selection'
import type { Expense } from './state'
import { diningCredit, featuredMeals, money, moneyRange } from './trip-data'
import { Kicker } from './ui'
import './dining-order.css'

type DiningOrderProps = {
  restaurant: RestaurantProfile
  selection?: DiningSelection
  expenses: Expense[]
  onChange: (change: (previous: DiningSelection | undefined) => DiningSelection) => void
  onSync: (payment: number) => void
}

const amountInstruction = `请输入 0 至 ${money(maxDiningAmount)} 元，最多两位小数。`

function defaultSelection(plan: DiningPlan): DiningSelection {
  return { planId: plan.id, items: plan.items, creditConfirmed: false, eligibleAmount: '', actualPayment: '' }
}

function orderAmount(dish: DiningDish, item: DiningOrderItem) {
  return item.price ?? (dish.verifiedPrice === undefined ? '' : String(dish.verifiedPrice))
}

function orderDish(restaurant: RestaurantProfile, item: DiningOrderItem): DiningDish | undefined {
  if (item.customName) return {
    id: item.dishId, name: item.customName, category: '自选菜', priority: '',
    description: '', portion: '', availability: '按当日菜单',
  }
  return restaurant.dishes.find(candidate => candidate.id === item.dishId)
}

function DiningOrderRow({ dish, item, onQuantity, onPrice, onRemove }: {
  dish: DiningDish
  item: DiningOrderItem
  onQuantity: (change: number) => void
  onPrice: (price: string) => void
  onRemove: () => void
}) {
  const price = orderAmount(dish, item)
  const invalidPrice = price.trim() !== '' && diningAmountCents(price) === undefined
  const priceErrorId = `dining-price-error-${dish.id}`

  return <li className="dining-order-row">
    <div className="dining-order-dish">
      <div><strong>{dish.name}</strong><span>{dish.category}{dish.priority && ` · ${dish.priority}`}</span></div>
      {dish.description && <p>{dish.description}</p>}
      <small>{dish.portion || dish.availability}</small>
    </div>
    <div className="dining-order-controls">
      <div className="dining-quantity" role="group" aria-label={`${dish.name}份数`}>
        <button type="button" aria-label={`减少${dish.name}份数`} disabled={item.quantity <= 1} onClick={() => onQuantity(-1)}><Minus size={15} aria-hidden="true" /></button>
        <output aria-label={`${dish.name}当前份数`}>{item.quantity}</output>
        <button type="button" aria-label={`增加${dish.name}份数`} disabled={item.quantity >= maxDiningQuantity} onClick={() => onQuantity(1)}><Plus size={15} aria-hidden="true" /></button>
      </div>
      <label className="dining-dish-price">
        <span>单价（元）</span>
        <input type="text" inputMode="decimal" aria-label={`${dish.name}单价（元）`}
          id={`dining-price-${dish.id}`} value={price} maxLength={maxDiningAmountLength} placeholder="到店确认"
          aria-invalid={invalidPrice || undefined} aria-describedby={invalidPrice ? priceErrorId : undefined}
          onChange={event => onPrice(event.currentTarget.value)} />
      </label>
      <button type="button" className="dining-remove-dish" aria-label={`移除${dish.name}`}
        id={`dining-remove-${dish.id}`} onClick={onRemove}><Trash2 size={16} aria-hidden="true" /></button>
      {invalidPrice && <p id={priceErrorId} className="dining-order-error">{amountInstruction}</p>}
    </div>
  </li>
}

export default function DiningOrder({ restaurant, selection, expenses, onChange, onSync }: DiningOrderProps) {
  const firstPlan = restaurant.plans[0]
  if (!firstPlan) throw new Error(`餐厅 ${restaurant.id} 缺少点菜方案。`)
  const current = selection ?? defaultSelection(firstPlan)
  const activePlan = restaurant.plans.find(plan => plan.id === current.planId) ?? firstPlan
  const selected = current.items.flatMap(item => {
    const dish = orderDish(restaurant, item)
    return dish ? [{ dish, item, priceCents: diningAmountCents(orderAmount(dish, item)) }] : []
  })
  const availableDishes = restaurant.dishes.filter(dish => !selected.some(entry => entry.dish.id === dish.id))
  const missingPrices = selected.filter(entry => entry.priceCents === undefined).length
  const knownCents = selected.reduce((total, entry) => total + (entry.priceCents ?? 0) * entry.item.quantity, 0)
  const completeBill = selected.length > 0 && missingPrices === 0
  const offersCredit = restaurant.id === 'made-in-china'
  const maxCreditCents = diningCredit * 100
  const eligibleCents = diningAmountCents(current.eligibleAmount)
  const expectedDeduction = Math.min(maxCreditCents, knownCents, eligibleCents ?? maxCreditCents)
  const repeatsEel = selected.filter(({ dish }) => /鳝|炝虎尾/.test(dish.name)).length > 1
  const syncedExpense = expenses.find(expense => expense.id === diningExpenseId(restaurant.id))
  const { min, max } = featuredMeals[restaurant.id]
  const [paymentError, setPaymentError] = useState('')
  const [customDishName, setCustomDishName] = useState('')
  const [customDishError, setCustomDishError] = useState('')
  const focusAfterChange = useRef('')

  useLayoutEffect(() => {
    if (!focusAfterChange.current) return
    document.getElementById(focusAfterChange.current)?.focus()
    focusAfterChange.current = ''
  }, [selection])

  function changeSelection(change: (previous: DiningSelection) => DiningSelection) {
    onChange(previous => change(previous ?? defaultSelection(firstPlan)))
  }

  function choosePlan(plan: DiningPlan) {
    changeSelection(previous => ({
      ...previous,
      planId: plan.id,
      items: [
        ...plan.items.map(item => ({ ...item, price: previous.items.find(entry => entry.dishId === item.dishId)?.price })),
        ...previous.items.filter(item => item.customName),
      ],
    }))
  }

  function changeItem(dishId: string, change: (item: DiningOrderItem) => DiningOrderItem) {
    changeSelection(previous => ({
      ...previous, items: previous.items.map(item => item.dishId === dishId ? change(item) : item),
    }))
  }

  function addDish(dishId: string) {
    focusAfterChange.current = `dining-price-${dishId}`
    changeSelection(previous => previous.items.some(item => item.dishId === dishId) ? previous : {
      ...previous, items: [...previous.items, { dishId, quantity: 1 }],
    })
  }

  function removeDish(dishId: string, index: number) {
    const nextDish = selected[index + 1] ?? selected[index - 1]
    focusAfterChange.current = nextDish ? `dining-remove-${nextDish.dish.id}` : 'dining-add-dish'
    changeSelection(previous => ({ ...previous, items: previous.items.filter(item => item.dishId !== dishId) }))
  }

  function addCustomDish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = customDishName.trim()
    if (!name || name.length > maxDiningDishNameLength) {
      setCustomDishError(`请输入 1 至 ${maxDiningDishNameLength} 个字符的菜名。`)
      return
    }
    if (selected.some(entry => entry.dish.name === name) || availableDishes.some(dish => dish.name === name)) {
      setCustomDishError(`「${name}」已经在已选菜品或候选清单中。`)
      return
    }
    const suffix = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const dishId = `custom-${suffix}`
    focusAfterChange.current = `dining-price-${dishId}`
    changeSelection(previous => ({
      ...previous, items: [...previous.items, { dishId, customName: name, quantity: 1 }],
    }))
    setCustomDishName('')
    setCustomDishError('')
  }

  function syncPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cents = diningAmountCents(current.actualPayment)
    if (cents === undefined) {
      setPaymentError(current.actualPayment.trim() ? `实付金额「${current.actualPayment}」有误。${amountInstruction}` : '请先填写账单实付金额。')
      event.currentTarget.querySelector('input')?.focus()
      return
    }
    setPaymentError('')
    onSync(cents / 100)
  }

  return <section className="dining-order" id="dining-order" tabIndex={-1} aria-labelledby="dining-order-title">
    <header className="dining-order-heading">
      <div><Kicker>For Two</Kicker><h2 id="dining-order-title">两人点菜</h2></div>
      <p>两人目标预算 <strong>¥{moneyRange(min, max)}</strong></p>
    </header>
    {restaurant.plans.length > 1 && <div className="dining-order-plans" role="group" aria-label="两人点菜方案">
      {restaurant.plans.map((plan, index) => <button type="button" key={plan.id} aria-pressed={activePlan.id === plan.id}
        onClick={() => { if (activePlan.id !== plan.id) choosePlan(plan) }}>
        <span>方案 {String.fromCharCode(65 + index)}</span><strong>{plan.name}</strong>
      </button>)}
    </div>}
    <p className="dining-order-plan-note">{restaurant.plans.length === 1 && <strong>{activePlan.name} · </strong>}{activePlan.description}</p>
    <div className="dining-order-columns">
      <div>
        {selected.length > 0 ? <ul className="dining-order-items" aria-label="已选菜品">
          {selected.map(({ dish, item }, index) => <DiningOrderRow key={dish.id} dish={dish} item={item}
            onQuantity={change => changeItem(dish.id, entry => ({
              ...entry, quantity: Math.min(maxDiningQuantity, Math.max(1, entry.quantity + change)),
            }))}
            onPrice={price => changeItem(dish.id, entry => ({ ...entry, price }))}
            onRemove={() => removeDish(dish.id, index)} />)}
        </ul> : <p className="dining-order-empty">还未选菜。可以添加菜品或切换点菜方案。</p>}
        {repeatsEel && <p className="dining-order-tip" role="status">已选两道鳝鱼菜，两人用餐可以二选一。</p>}
        <details className="dining-order-add">
          <summary id="dining-add-dish"><Plus size={17} aria-hidden="true" />添加菜品 <ChevronDown size={16} aria-hidden="true" /></summary>
          {availableDishes.length > 0 && <ul>
            {availableDishes.map(dish => <li key={dish.id}>
              <span><strong>{dish.name}</strong><small>{dish.category} · {dish.verifiedPrice === undefined ? '单价到店确认' : `¥${money(dish.verifiedPrice)}`}</small></span>
              <button type="button" className="outline-button" aria-label={`添加${dish.name}`} onClick={() => addDish(dish.id)}><Plus size={14} aria-hidden="true" />添加</button>
            </li>)}
          </ul>}
          <form className="dining-custom-dish" onSubmit={addCustomDish} noValidate>
            <label className="dining-bill-field">
              <span>自选菜名</span>
              <input type="text" placeholder="填写菜单上的菜名" value={customDishName} maxLength={maxDiningDishNameLength}
                aria-invalid={Boolean(customDishError) || undefined} aria-describedby={customDishError ? 'dining-custom-dish-error' : undefined}
                onChange={event => { setCustomDishName(event.currentTarget.value); setCustomDishError('') }} />
            </label>
            <button type="submit" className="outline-button">添加自选菜</button>
            {customDishError && <p className="dining-order-error" id="dining-custom-dish-error" role="alert">{customDishError}</p>}
          </form>
        </details>
      </div>
      <aside className="dining-order-bill" aria-label="预计账单与实际消费">
        <div className="dining-order-total" aria-live="polite">
          <span>{completeBill ? '预计原价合计' : '已知菜价小计'}</span>
          <strong>{selected.length > missingPrices ? `¥${money(knownCents / 100)}` : '—'}</strong>
          {missingPrices > 0 && <p>{missingPrices} 道菜价待填写或核对，完整金额待定。</p>}
        </div>
        {offersCredit && <fieldset className="dining-order-credit">
          <legend>¥{diningCredit} 酒店餐饮额度</legend>
          <label className="dining-credit-check">
            <input type="checkbox" checked={current.creditConfirmed}
              onChange={event => {
                const creditConfirmed = event.currentTarget.checked
                changeSelection(previous => ({ ...previous, creditConfirmed }))
              }} />
            <span>{current.creditConfirmed ? '已确认可用' : '待确认，核实后勾选可用'}</span>
          </label>
          {current.creditConfirmed && <label className="dining-bill-field">
            <span>符合抵扣条件的消费（元）</span>
            <input type="text" inputMode="decimal" value={current.eligibleAmount} maxLength={maxDiningAmountLength} placeholder="按账单填写"
              aria-invalid={current.eligibleAmount.trim() !== '' && eligibleCents === undefined ? true : undefined}
              onChange={event => {
                const eligibleAmount = event.currentTarget.value
                changeSelection(previous => ({ ...previous, eligibleAmount }))
              }} />
            {current.eligibleAmount.trim() !== '' && eligibleCents === undefined && <small className="dining-order-error">{amountInstruction}</small>}
          </label>}
          {completeBill && (current.creditConfirmed
            ? eligibleCents !== undefined && <p>可抵扣 <strong>¥{money(expectedDeduction / 100)}</strong>，预计实付 <strong>¥{money((knownCents - expectedDeduction) / 100)}</strong>。</p>
            : <p>若账单全额适用，预计实付 <strong>¥{money((knownCents - Math.min(maxCreditCents, knownCents)) / 100)}</strong>。</p>)}
        </fieldset>}
        <details className="dining-sync">
          <summary>同步实付至旅行预算 <ChevronDown size={16} aria-hidden="true" /></summary>
          <form onSubmit={syncPayment} noValidate>
            <p>按账单填写最终实付。若已抵扣，填写抵扣后的金额。</p>
            <label className="dining-bill-field">
              <span>账单实付（元）</span>
              <input type="text" inputMode="decimal" aria-invalid={Boolean(paymentError) || undefined} value={current.actualPayment}
                maxLength={maxDiningAmountLength} placeholder="按账单填写"
                aria-describedby={paymentError ? 'dining-payment-error' : undefined}
                onChange={event => {
                  const actualPayment = event.currentTarget.value
                  setPaymentError('')
                  changeSelection(previous => ({ ...previous, actualPayment }))
                }} />
            </label>
            {paymentError && <p className="dining-order-error" id="dining-payment-error" role="alert">{paymentError}</p>}
            <div className="dining-sync-actions">
              <button type="submit" className="solid-button">{syncedExpense ? '更新预算记录' : '记入旅行预算'}</button>
              <a href="#budget" className="text-link">查看预算 <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </form>
        </details>
        <p className="dining-synced-amount" role="status">{syncedExpense && <>预算已记实付 <strong>¥{money(syncedExpense.amount)}</strong></>}</p>
      </aside>
    </div>
  </section>
}
