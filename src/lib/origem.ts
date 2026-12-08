/**
 * Procedência do visitante — de onde ele veio antes de virar lead.
 *
 * Sem isto o lead chega no Notion sem origem: dá para saber quantos orçamentos
 * entraram, nunca se o post do Instagram trouxe algum. É o que separa publicar
 * de publicar e saber se funcionou.
 *
 * Vale o PRIMEIRO toque da sessão, não o último. Quem entra pelo story, passa
 * pela home, lê os projetos e só então abre o cotador tem que continuar
 * creditado ao story — no último clique a origem seria sempre o próprio site.
 *
 * O `origem` que já ia nos webhooks diz em qual formulário a pessoa estava
 * (`portfolio/orcamento`). Este arquivo responde a outra pergunta: como ela
 * chegou até lá. Os dois convivem.
 */

const CHAVE = "pcm:origem";

export interface Origem {
  /** instagram, linkedin, google, whatsapp, direto... */
  canal: string;
  /** Agrupador da campanha (utm_campaign), ex.: "set26". */
  campanha: string;
  /** Qual arte trouxe (utm_content), ex.: "post-coach". */
  peca: string;
  /** ISO do primeiro acesso da sessão. */
  chegada: string;
}

const DIRETO: Origem = { canal: "direto", campanha: "", peca: "", chegada: "" };

/**
 * Encurta o domínio de quem indicou para um nome utilizável.
 * `l.instagram.com` e `instagram.com` viram os dois "instagram" — senão a
 * mesma origem aparece partida em duas linhas no relatório.
 */
function canalDoReferrer(referrer: string): string | null {
  if (!referrer) return null;
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return null;
  }

  // Navegação dentro do próprio site não é origem nova.
  if (host === window.location.hostname) return null;

  const conhecidos: Record<string, string> = {
    "instagram.com": "instagram",
    "facebook.com": "facebook",
    "linkedin.com": "linkedin",
    "google.com": "google",
    "bing.com": "bing",
    "whatsapp.com": "whatsapp",
    "t.co": "twitter",
    "youtube.com": "youtube",
    "github.com": "github",
  };

  // Encaixa subdomínios (l.instagram.com, www.google.com.br, lm.facebook.com).
  for (const [dominio, nome] of Object.entries(conhecidos)) {
    const raiz = dominio.split(".")[0];
    if (host === dominio || host.includes(`${raiz}.`)) return nome;
  }

  return host.replace(/^www\./, "");
}

/**
 * Grava a origem na primeira visita da sessão. Chamar uma vez, na subida do app.
 * Rodar de novo não sobrescreve — é isso que garante o primeiro toque.
 */
export function capturarOrigem(): void {
  try {
    if (sessionStorage.getItem(CHAVE)) return;

    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const canal = utmSource || canalDoReferrer(document.referrer) || "direto";

    const origem: Origem = {
      canal,
      campanha: params.get("utm_campaign") ?? "",
      peca: params.get("utm_content") ?? "",
      chegada: new Date().toISOString(),
    };

    sessionStorage.setItem(CHAVE, JSON.stringify(origem));
  } catch {
    // Aba anônima, cookies bloqueados ou storage cheio: seguir sem origem é
    // muito melhor do que derrubar a página de quem ia virar lead.
  }
}

/** Origem gravada na sessão. Nunca lança; sem dado, devolve "direto". */
export function origemAtual(): Origem {
  try {
    const bruto = sessionStorage.getItem(CHAVE);
    if (!bruto) return DIRETO;
    return { ...DIRETO, ...(JSON.parse(bruto) as Partial<Origem>) };
  } catch {
    return DIRETO;
  }
}

/**
 * Versão de uma linha, para eventos de analytics e para leitura rápida no
 * Notion: "instagram/post-coach", "google", "direto".
 */
export function origemResumo(): string {
  const { canal, peca } = origemAtual();
  return peca ? `${canal}/${peca}` : canal;
}
