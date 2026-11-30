// Mensagens pra compartilhar o Fluxo.
export const SITE = "fluxofinanca.vercel.app"

const CORPO = `O Fluxo mostra, todo dia, quanto ainda cabe no seu mês.

- Quanto dá pra gastar por dia sem apertar
- Lançar um gasto escrevendo do seu jeito: "mercado 87 e uber 23"
- Antes de comprar, ver se cabe e como ficam as próximas faturas
- Uma retrospectiva a cada salário

Está em fase de testes, então está tudo liberado e de graça.`

/** Convite geral: pra mandar pra qualquer amigo. */
export const conviteGeral = (de?: string) => `Oi! ${de ? `${de} te convidou pro Fluxo.` : "Te convidaram pro Fluxo."}

${CORPO}

Abra ${SITE} no Safari e adicione à tela de início.`

/** Quando o acesso é criado no painel: vai com e-mail e senha temporária. */
export const conviteAcesso = (nome: string, email: string, senha: string) => `Oi, ${nome.split(" ")[0]}. Seu acesso ao Fluxo está pronto.

${CORPO}

Seu acesso:
${SITE}
E-mail: ${email}
Senha temporária: ${senha}

No primeiro acesso você cria a sua senha. Depois adicione à tela de início pelo Safari.`

/** Abre o compartilhar do iPhone; se não der, copia. Devolve o que aconteceu. */
export async function compartilhar(text: string): Promise<"shared" | "copied" | "fail"> {
  try { if (navigator.share) { await navigator.share({ text }); return "shared" } } catch (e) { if ((e as Error).name === "AbortError") return "fail" }
  try { await navigator.clipboard.writeText(text); return "copied" } catch { return "fail" }
}
