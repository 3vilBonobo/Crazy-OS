const themes = {
  computer:[0,1,2,3], documents:[4,5,6,7], bin:[8,9,10,11],
  close:[12,13,14,15], drag:[16,17,18,19], clock:[20,21,22,23],
  pointer:[24,25], idle:[26,27], text:[28,29], shutdown:[30,31],
  aquarium:[3,22,25], garden:[7,11,26]
}
export type Trigger = keyof typeof themes

// Keep the collection across fictional reboots so repeated exploration finds new work.
export function encounters(random = Math.random) {
  const all = [...new Set(Object.values(themes).flat())]
  let remaining = all.slice()
  let last = -1
  let misses = 0
  let count = 0

  function remember(id:number) {
    last = id
    remaining = remaining.filter(value => value !== id)
  }

  function draw(trigger:Trigger) {
    if (!remaining.length) remaining = all.slice()
    const pool = remaining.filter(id => id !== last)
    const related = pool.filter(id => themes[trigger].includes(id))
    const choices = related.length && random() < .75 ? related : pool
    const id = choices[Math.floor(random() * choices.length)]
    remember(id)
    return id
  }

  function next(trigger:Trigger) {
    // One ordinary action between surprises. The third action always pays off.
    const chance = Math.min(.45, .35 + count * .01)
    misses++
    const limit = 3
    if (misses === 1 || (misses < limit && random() >= chance)) return null
    misses = 0
    count++
    return count % 5 === 0 ? 'scene' : draw(trigger)
  }

  function surprise(trigger:Trigger) {
    misses = 0
    return draw(trigger)
  }
  return {next, surprise, remember, reset(){ misses = count = 0 }}
}
