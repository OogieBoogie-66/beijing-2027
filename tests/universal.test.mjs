import test from 'node:test'
import assert from 'node:assert/strict'
import { experiences, initialPark, suggestions, waitLevel, completionKey, limits } from '../src/universal.ts'

const now = Date.parse('2027-01-01T11:00:00+08:00')
const [castle, coaster, adventure, battle] = experiences
const pick = (fields, completed = {}) => suggestions({ park: { ...initialPark, ...fields }, completed }, now)
const record = (minutes) => ({ minutes, at: now })

test('only a manually selected early ride can be recommended during early admission', () => {
  assert.deepEqual(pick({ opening: castle.id }), [castle])
  assert.deepEqual(pick({ opening: adventure.id }), [adventure])
  assert.deepEqual(pick({ opening: 'limited' }), [])
  assert.deepEqual(pick({ opening: coaster.id, flags: { [coaster.id]: '停运' } }), [])
})
test('each wait threshold is inclusive and expires at 30 minutes', () => {
  for (const ride of experiences) {
    const [short, long] = limits[ride.rank]
    const level = (minutes, age = 0) =>
      waitLevel(ride, { ...initialPark, waits: { [ride.id]: record(minutes) } }, now + age)
    assert.equal(waitLevel(ride, initialPark, now), '未知')
    assert.equal(level(0), '优先考虑')
    assert.equal(level(short), '优先考虑')
    assert.equal(level(short + 1), '权衡')
    assert.equal(level(long), '权衡')
    assert.equal(level(long + 1), '暂缓')
    assert.equal(level(15, 1800000), '未知')
    assert.equal(level(15, -1000), '未知')
  }
})
test('same land, skip, manual rank, prior completion and indoor preferences', () => {
  const area = 'transformer'
  assert.equal(pick({ area })[0], coaster)
  assert.equal(pick({ area, priorities: { [coaster.id]: 'C' } })[0], battle)
  assert.equal(pick({ area }, { [completionKey(coaster.id)]: true })[0], battle)
  for (const status of ['停运', '不感兴趣', '暂时跳过'])
    assert.equal(pick({ area, flags: { [coaster.id]: status } })[0], battle)
  assert.ok(
    pick({ area, indoors: true, preference: '低刺激' }).every((ride) => ride.indoor && ride.intensity === '低'),
  )
})
test('long queues yield distinct alternatives', () => {
  const waits = Object.fromEntries(
    experiences.filter((ride) => ride.rank === 'S').map((ride) => [ride.id, record(91)]),
  )
  const options = pick({ waits })
  assert.ok(options.length > 0 && options.length <= 3)
  assert.equal(options.length, new Set(options).size)
  assert.ok(options.every((ride) => ride.rank !== 'S'))
})
