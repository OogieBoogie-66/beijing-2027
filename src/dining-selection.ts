import type { RestaurantId } from './dining-content'

export type DiningOrderItem = {
  dishId: string
  quantity: number
  price?: string
  customName?: string
}

export type DiningSelection = {
  planId: string
  items: DiningOrderItem[]
  creditConfirmed: boolean
  eligibleAmount: string
  actualPayment: string
}

export const maxDiningAmount = 10_000_000
export const maxDiningQuantity = 99
export const maxDiningAmountLength = 14
export const maxDiningDishNameLength = 48

export function diningExpenseId(restaurantId: RestaurantId) {
  return `dining-${restaurantId}`
}

export function diningAmountCents(text: string): number | undefined {
  const amount = text.normalize('NFKC').trim()
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(amount)) return undefined
  const [yuan, fraction = ''] = amount.split('.')
  const cents = Number(yuan) * 100 + Number(fraction.padEnd(2, '0'))
  return cents <= maxDiningAmount * 100 ? cents : undefined
}

function isAmountText(value: unknown): value is string {
  return typeof value === 'string' && value.length <= maxDiningAmountLength
}

function isDiningOrderItem(value: unknown): value is DiningOrderItem {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const item = value as Record<string, unknown>
  return typeof item.dishId === 'string' && item.dishId.length > 0
    && typeof item.quantity === 'number' && Number.isInteger(item.quantity)
    && item.quantity >= 1 && item.quantity <= maxDiningQuantity
    && (item.price === undefined || isAmountText(item.price))
    && (item.customName === undefined || (item.dishId.startsWith('custom-')
      && typeof item.customName === 'string' && item.customName.trim().length > 0 && item.customName.length <= maxDiningDishNameLength))
}

export function isDiningSelection(value: unknown): value is DiningSelection {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const selection = value as Record<string, unknown>
  const items = selection.items
  return typeof selection.planId === 'string' && selection.planId.length > 0
    && Array.isArray(items) && items.every(isDiningOrderItem)
    && new Set(items.map(item => item.dishId)).size === items.length
    && typeof selection.creditConfirmed === 'boolean'
    && isAmountText(selection.eligibleAmount) && isAmountText(selection.actualPayment)
}
