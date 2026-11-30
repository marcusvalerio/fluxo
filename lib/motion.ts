// Movimento do Fluxo: um padrão só. O movimento confirma o que a pessoa fez ou o que mudou;
// nada se move sozinho em loop. Mola só onde há gesto físico (sheet, pílula, toque). Sem blur.
import type { Transition } from "framer-motion"

export const EASE = { out: [0.22, 1, 0.36, 1], inOut: [0.65, 0, 0.35, 1] } as const
export const DUR = { 1: 0.16, 2: 0.28, 3: 0.48 } as const

export const SPRING = {
  ui: { type: "spring", stiffness: 420, damping: 40, mass: 1 },
  sheet: { type: "spring", stiffness: 380, damping: 40 },
  press: { type: "spring", stiffness: 600, damping: 35 },
  number: { type: "spring", stiffness: 120, damping: 26, restDelta: 0.5 },
} as const satisfies Record<string, Transition>

export const M = {
  screen: {
    initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, transition: { duration: DUR[1], ease: EASE.out } },
    transition: { duration: DUR[2], ease: EASE.out },
  },
  rise: { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } },
  riseT: (i = 0): Transition => ({ duration: DUR[2], ease: EASE.out, delay: Math.min(i, 4) * 0.04 }),
  sheetEnter: SPRING.sheet as Transition,
  sheetExit: { duration: DUR[2], ease: EASE.inOut } as Transition,
  tap: { scale: 0.97 },
  tapStrong: { scale: 0.92 },
  pill: SPRING.ui as Transition,
  collapse: { duration: DUR[2], ease: EASE.inOut } as Transition,
  listItem: {
    initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, height: 0, transition: { duration: DUR[1], ease: EASE.inOut } },
    transition: { duration: DUR[2], ease: EASE.out },
  },
  chart: { duration: DUR[3], ease: EASE.out } as Transition,
  chartStagger: (i: number): Transition => ({ duration: DUR[3], ease: EASE.out, delay: Math.min(i * 0.015, 0.2) }),
  textSwap: { duration: DUR[1], ease: EASE.out } as Transition,
  celebrate: { type: "spring", stiffness: 300, damping: 18 } as Transition,
} as const
