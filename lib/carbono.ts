// Versão Carbono: um prêmio pra quem está com a saúde financeira Ótima (nota 80 ou mais).
// Conquistou uma vez, fica: a medalha não some num mês ruim. O tema nunca liga sozinho: a pessoa escolhe.
const K = { ganhou: "fluxo-carbono-ganhou", usar: "fluxo-carbono-usar" }
const get = (k: string) => { try { return localStorage.getItem(k) === "1" } catch { return false } }
const set = (k: string, v: boolean) => { try { localStorage.setItem(k, v ? "1" : "0") } catch {} }

export const NOTA_CARBONO = 80

export const carbono = {
  ganhou: () => get(K.ganhou),
  usando: () => get(K.ganhou) && get(K.usar),
  /** Registra a conquista. Devolve true se foi agora (pra mostrar a medalha chegando). */
  conquistar: (score: number) => {
    if (score < NOTA_CARBONO || get(K.ganhou)) return false
    set(K.ganhou, true); return true // ganha a medalha; o tema só muda se a pessoa escolher
  },
  usar: (v: boolean) => { set(K.usar, v); aplicar() },
}

/** Põe ou tira o tema no <html>. */
export function aplicar() {
  if (typeof document === "undefined") return
  if (carbono.usando()) document.documentElement.dataset.tema = "carbono"
  else delete document.documentElement.dataset.tema
}
