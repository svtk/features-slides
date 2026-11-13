import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { defineShortcutsSetup } from '@slidev/types'

export default defineShortcutsSetup((nav: NavOperations, base: ShortcutOptions[]) => {
  return [
    ...base,
    {
      name: 'go_first_home',
      key: 'home',
      fn: () => nav.goFirst(),
    },
    {
      name: 'go_last_end',
      key: 'end',
      fn: () => nav.goLast(),
    },
  ]
})
