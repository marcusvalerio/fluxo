"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Sheet } from "./ui"
import { aplicar, carbono, NOTA_CARBONO } from "@/lib/carbono"

/** O desenho da medalha: disco de carbono com trama fina e aro de papel. */
export function MedalhaCarbono({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      <defs>
        <pattern id="mc-trama" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4" height="4" fill="#161616" />
          <rect width="2" height="4" fill="#222222" />
        </pattern>
        <linearGradient id="mc-aro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F1EA" /><stop offset=".55" stopColor="#B9B5AC" /><stop offset="1" stopColor="#EDE9E1" />
        </linearGradient>
        <radialGradient id="mc-luz" cx=".3" cy=".25" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset=".6" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#mc-aro)" />
      <circle cx="20" cy="20" r="16.5" fill="url(#mc-trama)" />
      <circle cx="20" cy="20" r="16.5" fill="url(#mc-luz)" />
      <circle cx="20" cy="20" r="12.5" fill="none" stroke="#EDE9E1" strokeOpacity=".35" strokeWidth=".6" />
      {/* a marca do Fluxo: três palitos, como no ícone de fluxo */}
      <path d="M15 25v-5M20 25V14M25 25v-7.5" stroke="#EDE9E1" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

/** Medalha ao lado do nome. Só aparece pra quem já conquistou a versão Carbono. */
export function Medalha({ score }: { score: number }) {
  const [ganhou, setGanhou] = useState(false)
  const [usando, setUsando] = useState(false)
  const [nova, setNova] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const agora = carbono.conquistar(score)
    setGanhou(carbono.ganhou()); setUsando(carbono.usando()); aplicar()
    if (agora) { setNova(true); setOpen(true) }
  }, [score])

  if (!ganhou) return null
  const trocar = (v: boolean) => { carbono.usar(v); setUsando(v) }

  return (
    <>
      <motion.button onClick={() => setOpen(true)} aria-label="Medalha Carbono"
        initial={nova ? { scale: 0, rotate: -90 } : false} animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="grid size-[46px] place-items-center rounded-full">
        <MedalhaCarbono size={34} />
      </motion.button>
      <Sheet open={open} onClose={() => { setOpen(false); setNova(false) }}>
        <div className="flex flex-col items-center gap-5 px-2 pb-2 pt-2 text-center">
          <MedalhaCarbono size={96} />
          <div>
            <h2 className="ttl text-h1">{nova ? "Você conquistou o Carbono" : "Versão Carbono"}</h2>
            <p className="mx-auto mt-2 max-w-[34ch] text-body text-smoke">
              Pra quem chega na saúde financeira Ótima, com nota {NOTA_CARBONO} ou mais. A medalha é sua: fica mesmo se um mês apertar.
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-2 rounded-md bg-cotton p-1" role="radiogroup" aria-label="Tema">
            <button role="radio" aria-checked={!usando} onClick={() => trocar(false)}
              className={`h-12 rounded-sm text-body font-semibold ${!usando ? "bg-card text-ink shadow-sm" : "text-mute"}`}>Azul</button>
            <button role="radio" aria-checked={usando} onClick={() => trocar(true)}
              className={`h-12 rounded-sm text-body font-semibold ${usando ? "bg-card text-ink shadow-sm" : "text-mute"}`}>Carbono</button>
          </div>
          <button onClick={() => { setOpen(false); setNova(false) }} className="h-14 w-full rounded-full bg-ink text-lg font-semibold text-cotton">Fechar</button>
        </div>
      </Sheet>
    </>
  )
}
