import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { Download, PencilLine, Plus, Trash2 } from 'lucide-react'
import { itinerary } from './itinerary-data'
import {
  budgetCategories, budgetLines, confirmedBudget, diningCredit, money, moneyRange, sumBudget, totalBudget,
  type BudgetCategory,
} from './trip-data'
import { isDiningExpenseId, type Expense } from './state'
import { Disclosure, PageHeading, SectionHeading } from './ui'

type ExpenseDraft = Omit<Expense, 'amount'> & { amount: string }

function newExpense(date: string): ExpenseDraft {
  return { id: '', date, category: 'food', label: '', amount: '' }
}

function exportExpenses(expenses: Expense[]) {
  const csvCell = (value: string) => {
    const text = /^[=+\-@\t\r]/.test(value) ? "'" + value : value
    return '"' + text.replaceAll('"', '""') + '"'
  }
  const lines = expenses.map(expense => [
    expense.date, budgetCategories.find(category => category.id === expense.category)?.label ?? '',
    expense.label, String(expense.amount),
  ].map(csvCell).join(','))
  const file = new Blob(['\ufeff日期,分类,项目,金额（人民币）\r\n', lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const href = URL.createObjectURL(file)
  const download = document.createElement('a')
  download.href = href
  download.download = 'beijing-2027-expenses.csv'
  download.click()
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

export default function Budget({ expenses, onChange, today }: {
  expenses: Expense[]; onChange: (change: (existing: Expense[]) => Expense[]) => void; today: string
}) {
  const defaultDate = itinerary.find(day => day.date === today)?.date ?? itinerary[0].date
  const [draft, setDraft] = useState<ExpenseDraft | null>(null)
  const [error, setError] = useState('')
  const addExpenseButton = useRef<HTMLButtonElement>(null)
  const expenseAction = useRef<HTMLButtonElement | null>(null)
  const expenseDate = useRef<HTMLSelectElement>(null)
  const formOpen = draft !== null
  const actual = expenses.reduce((total, expense) => total + Math.round(expense.amount * 100), 0) / 100
  const categories = budgetCategories.map(category => ({
    ...category, ...sumBudget(budgetLines.filter(line => line.category === category.id)),
    actual: expenses.filter(expense => expense.category === category.id).reduce((sum, expense) => sum + Math.round(expense.amount * 100), 0) / 100,
  }))

  useLayoutEffect(() => {
    if (formOpen) {
      expenseDate.current?.focus()
    } else if (expenseAction.current) {
      const originalAction = expenseAction.current
      const action = originalAction.isConnected
        ? originalAction
        : document.getElementById(originalAction.id) ?? addExpenseButton.current
      expenseAction.current = null
      action?.focus()
    }
  }, [formOpen])

  function openExpense(expense: ExpenseDraft, button: HTMLButtonElement) {
    if (draft) {
      if (draft.id !== expense.id) setError('请先保存或取消当前记录，再打开另一笔。')
      expenseDate.current?.focus()
      return
    }
    expenseAction.current = button
    setError('')
    setDraft(expense)
  }

  function saveExpense(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft) return
    const enteredAmount = Number(draft.amount)
    const minimum = isDiningExpenseId(draft.id) ? 0 : 0.01
    if (!draft.label.trim() || !draft.amount || !Number.isFinite(enteredAmount) || enteredAmount < minimum) {
      setError(`请输入项目名称和至少 ${minimum} 元的金额（当前金额为 ${draft.amount || '空白'}）。`)
      return
    }
    const expense = { ...draft, label: draft.label.trim(), amount: Math.round(enteredAmount * 100) / 100 }
    if (expense.id) {
      if (!expenses.some(existing => existing.id === expense.id)) {
        setError('这笔消费记录已经删除，可以取消后重新记一笔。')
        return
      }
      onChange(existing => existing.map(record => record.id === expense.id ? expense : record))
    } else {
      const savedExpense = { ...expense, id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()) }
      onChange(existing => [...existing, savedExpense])
    }
    setDraft(null)
    setError('')
  }

  function removeExpense(expense: Expense, button: HTMLButtonElement) {
    if (!window.confirm(`删除「${expense.label}」的消费记录？`)) return
    const editButtons = Array.from(button.closest('.budget-ledger')?.querySelectorAll<HTMLButtonElement>('[data-expense-edit]') ?? [])
    const removedIndex = editButtons.findIndex(edit => edit.parentElement === button.parentElement)
    const nextAction = editButtons[removedIndex + 1] ?? editButtons[removedIndex - 1] ?? addExpenseButton.current
    onChange(existing => existing.filter(record => record.id !== expense.id))
    if (draft?.id === expense.id) {
      expenseAction.current = nextAction
      setDraft(null)
    } else {
      nextAction?.focus()
    }
  }

  return <div className="inner-page">
    <PageHeading title="旅行预算" description="两人合计 · 已确认费用不代表已付款。" />
    <div className="budget-metrics">
      <article><span>预算区间</span><strong>¥{moneyRange(totalBudget.min, totalBudget.max)}</strong><small>若 ¥{diningCredit} 额度全额适用，¥{moneyRange(totalBudget.min - diningCredit, totalBudget.max - diningCredit)}</small></article>
      <article><span>已确认费用</span><strong>¥{money(confirmedBudget)}</strong><small>往返高铁与两家酒店</small></article>
      <article><span>实际支出</span><strong>¥{money(actual)}</strong><small>{expenses.length} 笔记录 · 仅计实付录入</small></article>
      <article><span>{actual > totalBudget.max ? '超出预算上限' : '已记支出距上限'}</span><strong>¥{money(Math.abs(totalBudget.max - actual))}</strong><small>{actual > totalBudget.min ? '超出预算下限' : '距下限'} ¥{money(Math.abs(totalBudget.min - actual))}</small></article>
    </div>
    <section className="content-section budget-ledger" id="expenses">
      <SectionHeading title="实际消费" action={<button ref={addExpenseButton} className="solid-button" type="button" aria-expanded={formOpen} aria-controls={formOpen ? 'expense-form' : undefined} onClick={event => openExpense(newExpense(defaultDate), event.currentTarget)}><Plus size={16} aria-hidden="true" />记一笔</button>} />
      {draft && <form id="expense-form" className="expense-form" aria-labelledby="expense-form-title" onSubmit={saveExpense}>
        <h3 id="expense-form-title">{draft.id ? '编辑消费' : '新增消费'}</h3>
        <div className="expense-fields">
          <label>日期<select ref={expenseDate} value={draft.date} onChange={event => setDraft({ ...draft, date: event.currentTarget.value })}>{itinerary.map(day => <option key={day.date} value={day.date}>{day.dateLabel} {day.weekday}</option>)}</select></label>
          <label>分类<select value={draft.category} onChange={event => setDraft({ ...draft, category: event.currentTarget.value as BudgetCategory })}>{budgetCategories.map(category => <option key={category.id} value={category.id}>{category.label}</option>)}</select></label>
          <label>消费项目<input required maxLength={80} value={draft.label} onChange={event => setDraft({ ...draft, label: event.currentTarget.value })} placeholder="例如：环球影城门票" /></label>
          <label>金额（¥）<input required type="number" inputMode="decimal" min={isDiningExpenseId(draft.id) ? '0' : '0.01'} max="10000000" step="0.01" value={draft.amount} onChange={event => setDraft({ ...draft, amount: event.currentTarget.value })} placeholder="0.00" /></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions"><button type="submit" className="solid-button">保存记录</button><button type="button" className="outline-button" onClick={() => setDraft(null)}>取消</button></div>
      </form>}
      {expenses.length === 0 && !draft && <p className="empty-state">还没有消费记录。可录入高铁、酒店和旅途中的实际支出。</p>}
      {itinerary.map(day => {
        const dayExpenses = expenses.filter(expense => expense.date === day.date)
        return dayExpenses.length > 0 && <div className="expense-day" key={day.date}>
          <h3>{day.dateLabel} <small>{day.weekday}</small></h3>
          {dayExpenses.map(expense => <div className="expense-row" key={expense.id}>
            <div><strong>{expense.label}</strong><small>{budgetCategories.find(category => category.id === expense.category)?.label}</small></div>
            <b>¥{money(expense.amount)}</b>
            <button id={`expense-edit-${expense.id}`} className="icon-button" type="button" data-expense-edit aria-label={`编辑 ${expense.label}`} onClick={event => openExpense({ ...expense, amount: String(expense.amount) }, event.currentTarget)}><PencilLine size={17} aria-hidden="true" /></button>
            <button className="icon-button" type="button" aria-label={`删除 ${expense.label}`} onClick={event => removeExpense(expense, event.currentTarget)}><Trash2 size={17} aria-hidden="true" /></button>
          </div>)}
        </div>
      })}
      {expenses.length > 0 && <button type="button" className="outline-button export-button" onClick={() => exportExpenses(expenses)}><Download size={16} aria-hidden="true" />导出 CSV</button>}
    </section>
    <section className="content-section">
      <SectionHeading title="分类预算" />
      <p className="section-note spending-estimate">除已确认费用外，预估 ¥{moneyRange(totalBudget.min - confirmedBudget, totalBudget.max - confirmedBudget)}，含待确认与可选项目。</p>
      <div className="budget-bar" aria-hidden="true">{categories.map(category => <span key={category.id} style={{ background: category.color, flex: category.max }} />)}</div>
      <div className="category-list">{categories.map(category => <Disclosure key={category.id} title={category.label} meta={`预算 ¥${moneyRange(category.min, category.max)} · 已记 ¥${money(category.actual)}`}>
        <ul className="budget-lines">{budgetLines.filter(line => line.category === category.id).map(line => <li key={line.label}>
          <span>{line.label}<small className={`line-status ${line.status === '已确认' ? 'confirmed' : ''}`}>{line.status}</small></span><strong>¥{moneyRange(line.min, line.max)}</strong>
        </li>)}</ul>
      </Disclosure>)}</div>
      <p className="section-note">预算范围包括行程内的交通、住宿、门票和餐饮。购物、环球影城周边、非必要消费、改签费用及尚未确认的提前入园权益转让收入均在预算之外。</p>
    </section>
  </div>
}
