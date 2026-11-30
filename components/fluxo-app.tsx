"use client"

import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "framer-motion"
import dynamic from "next/dynamic"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Check, Plus } from "lucide-react"
import { Icon, type IconName } from "./icons"
import type { Snapshot } from "@/lib/types"
import type { Analysis } from "@/lib/finance"
import { analyze } from "@/lib/finance"
import { InicioScreen } from "./screens/inicio"
import { FluxoScreen } from "./screens/fluxo"
import { AgendaScreen } from "./screens/agenda"
import { CarteiraScreen } from "./screens/carteira"
import { Lancar } from "./lancar"
import { InstallGuide, useInstallPrompt } from "./install-guide"
import { useManterNotificacoes } from "./notificacoes"

import { Splash } from "./splash"
import { MASCOTE } from "@/lib/mascote"
import { aplicar as aplicarTema } from "@/lib/carbono"
import { ChuvaMoedas } from "./festa"
import { isNatal } from "@/lib/natal"
const Neve = dynamic(() => import("./natal").then((m) => m.Neve), { ssr: false })
import { falaDoLancamento, fxPrefs, reagir, type FxReaction } from "./fluximetro"

// o mascote só carrega no navegador e fora do caminho da primeira pintura
const FluxiChat = dynamic(() => import("./fluxi-chat").then((m) => m.FluxiChat), { ssr: false })
const FluximetroBuddy = dynamic(() => import("./fluximetro").then((m) => m.FluximetroBuddy), { ssr: false })
// guardado em memória: zera a cada vez que o app é aberto de verdade (sessionStorage sobrevivia no PWA do iPhone)
let splashShown = false
const Jogo = dynamic(() => import("./jogo").then((m) => m.Jogo), { ssr: false })

export type Tab = "inicio" | "fluxo" | "agenda" | "carteira"
export type AgendaView = "ritmo" | "dia"
const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: "inicio", label: "Início", icon: "home" },
  { id: "fluxo", label: "Fluxo", icon: "flux" },
  { id: "agenda", label: "Agenda", icon: "agenda" },
  { id: "carteira", label: "Carteira", icon: "wallet" },
]

export function FluxoApp({ snap }: { snap: Snapshot }) {
  const [tab, setTab] = useState<Tab>("inicio")
  const [lancar, setLancar] = useState(false)
  const install = useInstallPrompt()
  useManterNotificacoes()
  // abertura com o logo uma vez a cada vez que o app é aberto; depois o Fluximetro cai em cima do +
  // a abertura já vem no primeiro quadro (sem esperar o app carregar); só toca uma vez por visita
  const [splash, setSplash] = useState<boolean>(!splashShown)
  useEffect(() => { splashShown = true }, [])
  useEffect(() => { aplicarTema() }, [])
  const endSplash = useCallback(() => setSplash(false), [])
  useEffect(() => { try { if (localStorage.getItem("fluxo-barra") === "solid") document.documentElement.dataset.bar = "solid" } catch {} }, [])
  // modo Natal (dezembro até dia 6 de janeiro, ou o que estiver nos Ajustes)
  const [natal, setNatal] = useState(false)
  useEffect(() => {
    const upd = () => setNatal(isNatal(snap.today))
    upd(); window.addEventListener("fluxo:natal", upd)
    return () => window.removeEventListener("fluxo:natal", upd)
  }, [snap.today])
  const [agendaView, setAgendaView] = useState<AgendaView>("ritmo")
  const [jogo, setJogo] = useState(false)
  const [seed, setSeed] = useState<string | undefined>(undefined)
  useEffect(() => {
    const open = () => setJogo(true)
    const comprar = () => { setSeed("quero comprar "); setLancar(true) }
    window.addEventListener("fluxo:jogo", open)
    window.addEventListener("fluxo:comprar", comprar)
    return () => { window.removeEventListener("fluxo:jogo", open); window.removeEventListener("fluxo:comprar", comprar) }
  }, [])
  const goAgenda = (v: AgendaView) => { setAgendaView(v); setTab("agenda") }
  const [done, setDone] = useState<{ id: number; amount: number; kind: "income" | "expense"; label: string; parts: number } | null>(null)
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setDone(null), 2600)
    return () => clearTimeout(t)
  }, [done])
  const a = useMemo(() => analyze(snap), [snap])
  // recado do Fluximetro ao abrir: conta vencendo ou mês apertado
  const hello = useMemo<FxReaction | null>(() => {
    if (a.budget > 0 && a.free < 0) return { state: "apertado", text: "O mês sentou em mim. Segura os gastos até o próximo salário?", ms: 3200 }
    const soon = snap.bills.filter((b) => !b.paid && b.dueDay >= a.dayOfMonth && b.dueDay - a.dayOfMonth <= 3).sort((x, y) => x.dueDay - y.dueDay)[0]
    if (soon) return { state: "conta", text: soon.dueDay === a.dayOfMonth ? `${soon.name} vence hoje. Já tá anotado aqui na testa.` : `${soon.name} vence dia ${soon.dueDay}. Já tá anotado aqui na testa.`, ms: 3200 }
    return null
  }, [a, snap.bills])

  useEffect(() => { window.scrollTo({ top: 0 }); setMini(false) }, [tab])
  // iOS 27: a barra encolhe ao rolar para baixo e volta ao subir
  const [mini, setMini] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 40) setMini(false)
      else if (y > last + 6) setMini(true)
      else if (y < last - 6) setMini(false)
      last = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); setLancar(true) }
    }
    window.addEventListener("keydown", k)
    return () => window.removeEventListener("keydown", k)
  }, [])

  // "reduzir movimento" do sistema vale pra todas as animações do framer-motion do app
  return (
    <MotionConfig reducedMotion="user">
    <div className="relative mx-auto min-h-dvh max-w-[480px] overflow-x-clip pb-32">
      <AnimatePresence mode="wait">
        <motion.main key={tab} className="relative"
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -6, filter: "blur(6px)" }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
          {tab === "inicio" && <InicioScreen snap={snap} a={a} go={setTab} goAgenda={goAgenda} />}
          {tab === "fluxo" && <FluxoScreen snap={snap} a={a} />}
          {tab === "agenda" && <AgendaScreen snap={snap} a={a} view={agendaView} setView={setAgendaView} />}
          {tab === "carteira" && <CarteiraScreen snap={snap} a={a} />}
        </motion.main>
      </AnimatePresence>

      <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] px-4 pb-[max(20px,env(safe-area-inset-bottom))]">
        {/* sem transform/opacity no pai: senão o backdrop-filter do vidro não enxerga o conteúdo */}
        <div className="flex items-end gap-3">
          <motion.div layout initial={{ y: 80 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 36 }}
            className={`lg flex flex-1 items-center rounded-full p-1 ${mini ? "h-[52px]" : "h-[64px]"}`}>
            <LayoutGroup>
              {TABS.map((t) => {
                const on = tab === t.id
                return (
                  <button key={t.id} onClick={() => setTab(t.id)} aria-current={on ? "page" : undefined} aria-label={t.label}
                    className={`relative flex h-full flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-cap font-semibold ${on ? "text-ink" : "text-faint"}`}>
                    {on && <motion.span layoutId="pill" className="lg-pill absolute inset-0 rounded-full" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                    <motion.span className="relative" animate={{ y: on ? -1 : 0, scale: on ? 1.08 : 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}><Icon name={t.icon} size={mini ? 22 : 23} active={on} /></motion.span>
                    <AnimatePresence initial={false}>
                      {!mini && (
                        <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="relative overflow-hidden leading-tight">{t.label}</motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </LayoutGroup>
          </motion.div>
          <div className="relative shrink-0">
          {MASCOTE && <FluximetroBuddy ready={splash === false} hello={hello} snap={snap} a={a} natal={natal} />}
          {!MASCOTE && <ChatSolto snap={snap} a={a} />}
          <motion.button layout initial={{ y: 80 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 36, delay: 0.05 }} whileTap={{ scale: 0.9 }} onClick={() => setLancar(true)} aria-label="Lançar gasto"
            className={`lg-plus grid shrink-0 place-items-center rounded-full ${mini ? "size-[52px]" : "size-[64px]"}`}>
            <Plus size={28} strokeWidth={3.4} />
          </motion.button>
          </div>
        </div>
      </nav>

      <InstallGuide open={install.open} onClose={install.close} />
      <AnimatePresence>{splash && <Splash key="splash" onDone={endSplash} natal={natal} />}</AnimatePresence>
      <ChuvaMoedas />
      {natal && a.budget > 0 && a.free < 0 && <Neve />}
      <Jogo open={jogo} onClose={() => setJogo(false)} />
      <Lancar open={lancar} seed={seed} onClose={() => { setLancar(false); setSeed(undefined) }} snap={snap} a={a} onDone={(r) => {
        setDone({ ...r, id: Date.now() })
        const tight = r.kind === "expense" && a.budget > 0 && a.free - r.amount < 0
        try { navigator.vibrate?.(10) } catch {}
        setTimeout(() => reagir(falaDoLancamento(r.kind, r.label, tight, !fxPrefs.humor())), 900)
      }} />

      {/* confirmação: a cor enche a tela e um aviso de vidro aparece */}
      <AnimatePresence>
        {done && (
          <motion.div key={`f${done.id}`} className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <span className="absolute bottom-0 left-1/2 size-[260vmax] rounded-full"
              style={{ background: `radial-gradient(circle, ${done.kind === "income" ? "rgb(var(--c-accent-rgb) / 0.7)" : "rgb(var(--c-accent-rgb) / 0.9)"} 0%, rgb(var(--c-accent-rgb) / 0.25) 45%, transparent 70%)`, animation: "flood 900ms cubic-bezier(.2,.9,.2,1) forwards" }} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {done && (
          <motion.div key={`t${done.id}`} role="status"
            initial={{ opacity: 0, y: -30, scale: 0.9, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 30, delay: 0.25 }}
            className="lg fixed left-1/2 top-[max(16px,env(safe-area-inset-top))] z-[61] flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-full py-2 pl-2 pr-5">
            <span className="grid size-9 place-items-center rounded-full bg-otan text-white"><Check size={17} strokeWidth={2.6} /></span>
            <span className="min-w-0 truncate whitespace-nowrap text-body">
              <span className="font-semibold">{done.kind === "income" ? "Entrada lançada" : "Lançado"}</span>
              <span className="text-mute"> · {done.label} · </span>
              <span className="num">{done.parts > 1 ? `${done.parts}x de ${(done.amount / done.parts).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}` : done.amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  )
}

/** Sem o mascote, a conversa de lançar continua abrindo pelos botões "Conversar". */
function ChatSolto({ snap, a }: { snap: Snapshot; a: Analysis }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setOpen(true)
    window.addEventListener("fluxo:conversa", on)
    return () => window.removeEventListener("fluxo:conversa", on)
  }, [])
  return <FluxiChat open={open} onClose={() => setOpen(false)} snap={snap} a={a} />
}
