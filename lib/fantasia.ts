// Fantasias de Natal do Fluximetro: ele se veste de árvore ou de floco de neve e só a cara
// fica de fora, por um buraco oval, com aquele olhar de quem não pediu pra estar ali.
// Tudo na mesma caixa 0 0 100 100 do cofrinho; a cara fica no centro (50, 47).

import { COFRINHO_COLOR, COFRINHO_DARK } from "./cofrinho"

export type Fantasia = "arvore" | "floco"

const FACE = { cx: 50, cy: 47, rx: 17, ry: 11 }
const f = (n: number) => n.toFixed(1)

/** Bolinhas espalhadas pela roupa, sempre no mesmo lugar (sem Math.random pra não piscar a cada render). */
function bolinhas(pts: [number, number, number][], fill: string, op = 1) {
  return pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}"/>`).join("")
}

function arvore() {
  const vermelho = "#B3122E", escuro = "#7E0A1F", claro = "#E2485F"
  // três andares, cantos arredondados pelo stroke da mesma cor
  const corpo = "M50 8L63 24H58L74 42H67L86 64H77L91 86H9L23 64H14L33 42H26L42 24H37Z"
  const estrela = (() => {
    let d = ""
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 4 : 9
      d += `${i ? "L" : "M"}${f(50 + r * Math.cos(a))} ${f(0 + r * Math.sin(a))}`
    }
    return d + "Z"
  })()
  return `<g stroke-linejoin="round">
    <path d="${corpo}" fill="${vermelho}" stroke="${vermelho}" stroke-width="7"/>
    <path d="M14 82H86" stroke="${escuro}" stroke-width="6" stroke-linecap="round" opacity=".35"/>
    ${bolinhas([[30, 70, 3], [70, 72, 3.4], [22, 80, 2.4], [58, 78, 2.6], [40, 80, 2.2], [78, 82, 2], [36, 34, 2.4], [64, 36, 2.2], [26, 58, 2.2], [75, 57, 2.6], [50, 66, 2], [44, 28, 1.6]], claro)}
    ${bolinhas([[33, 71, 1.1], [73, 73, 1.2], [39, 35, 1]], "#fff", 0.7)}
    <path d="${estrela}" fill="${vermelho}" stroke="${vermelho}" stroke-width="3"/>
    ${bolinhas([[30, 50, 0.9], [68, 30, 0.8], [62, 70, 0.9], [20, 76, 0.8], [80, 66, 0.8]], "#fff", 0.8)}
  </g>`
}

function floco() {
  const gelo = "#D6D9E0", sombra = "#A9AEBA", brilho = "#FFFFFF"
  const { cx, cy } = FACE
  let braco = "", veia = ""
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 3
    const p = (r: number, da = 0) => [cx + r * Math.cos(a + da), cy + r * Math.sin(a + da)]
    const [x1, y1] = p(44)
    const [bx, by] = p(28)
    const [lx, ly] = [bx + 15 * Math.cos(a - 0.8), by + 15 * Math.sin(a - 0.8)]
    const [rx, ry] = [bx + 15 * Math.cos(a + 0.8), by + 15 * Math.sin(a + 0.8)]
    braco += `<path d="M${cx} ${cy}L${f(x1)} ${f(y1)}M${f(bx)} ${f(by)}L${f(lx)} ${f(ly)}M${f(bx)} ${f(by)}L${f(rx)} ${f(ry)}"/>`
    const [v0x, v0y] = p(24)
    const [v1x, v1y] = p(40)
    veia += `<path d="M${f(v0x)} ${f(v0y)}L${f(v1x)} ${f(v1y)}"/>`
  }
  return `<g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <g stroke="${sombra}" stroke-width="17" transform="translate(0 2)">${braco}</g>
    <g stroke="${gelo}" stroke-width="16">${braco}</g>
    <circle cx="${cx}" cy="${cy}" r="27" fill="${gelo}" stroke="none"/>
    <g stroke="${brilho}" stroke-width="2" opacity=".75">${veia}</g>
    ${bolinhas([[30, 22, 0.9], [74, 30, 0.8], [80, 60, 0.9], [24, 66, 0.8], [52, 85, 0.9], [62, 14, 0.7]], brilho, 0.9)}
  </g>`
}

/** Roupa inteira (atrás da cara). */
export function fantasiaMarkup(t: Fantasia) {
  const roupa = t === "arvore" ? arvore() : floco()
  const borda = t === "arvore" ? "#7E0A1F" : "#A9AEBA"
  const { cx, cy, rx, ry } = FACE
  return `${roupa}
    <ellipse cx="${cx}" cy="${cy + 1}" rx="${rx + 2.2}" ry="${ry + 2.2}" fill="${borda}" opacity=".55"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${COFRINHO_COLOR}"/>
    <ellipse cx="${cx - 6}" cy="${cy - 6}" rx="6" ry="2.2" fill="#fff" opacity=".18"/>`
}

/** Pálpebras caídas e sardinhas: vai por cima dos olhos. */
export function fantasiaRosto() {
  const { cx, cy, rx } = FACE
  return `<defs><clipPath id="fx-cara"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${FACE.ry}"/></clipPath></defs>
    <path clip-path="url(#fx-cara)" d="M${cx - rx} ${cy - 14}H${cx + rx}V${cy - 1}Q${cx} ${cy - 3.2} ${cx - rx} ${cy - 1}Z" fill="${COFRINHO_COLOR}"/>
    <path d="M37.5 46Q42 44.4 46.5 46M53.5 46Q58 44.4 62.5 46" stroke="${COFRINHO_DARK}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    ${bolinhas([[36, 53, 0.7], [38.5, 54.5, 0.6], [35, 55.5, 0.5], [64, 53, 0.7], [61.5, 54.5, 0.6], [65, 55.5, 0.5]], COFRINHO_DARK, 0.7)}`
}

/** Qual fantasia usar hoje: alterna a cada dia. */
export const fantasiaDoDia = (d = new Date()): Fantasia => (d.getDate() % 2 ? "arvore" : "floco")
