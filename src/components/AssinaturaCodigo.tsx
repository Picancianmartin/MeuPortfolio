import { useEffect, useRef, useState } from "react";

const NOME = "pietra martin";
const SIMBOLOS = "#{}[]%&*+=;!?$";

const sortear = () => SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
const embaralhar = () => Array.from(NOME, sortear);
const consulta = (q: string) => window.matchMedia(q).matches;

function useNaTela<T extends Element>() {
  const ref = useRef<T>(null);
  const [naTela, setNaTela] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observador = new IntersectionObserver(([entrada]) =>
      setNaTela(entrada.isIntersecting),
    );
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return [ref, naTela] as const;
}

/**
 * Devolve o nome letra a letra: símbolo enquanto cifrado, letra depois de
 * revelado. Fora da tela não há temporizador rodando.
 */
function useNomeCifrado(aberto: boolean, naTela: boolean) {
  const [ruido, setRuido] = useState(embaralhar);
  const [reveladas, setReveladas] = useState(0);
  const semMovimento = consulta("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (semMovimento || !naTela) return;

    if (aberto) {
      let passo = 0;
      const decifrar = window.setInterval(() => {
        passo += 1;
        setRuido(embaralhar());
        setReveladas(Math.floor(passo / 2));
        if (passo >= NOME.length * 2) window.clearInterval(decifrar);
      }, 35);
      return () => window.clearInterval(decifrar);
    }

    // Parado, troca um símbolo por vez para não parecer erro de carregamento.
    setReveladas(0);
    const piscar = window.setInterval(() => {
      const alvo = Math.floor(Math.random() * NOME.length);
      setRuido((atual) => atual.map((c, i) => (i === alvo ? sortear() : c)));
    }, 180);
    return () => window.clearInterval(piscar);
  }, [aberto, naTela, semMovimento]);

  return Array.from(NOME, (letra, i) => {
    const revelada = semMovimento || i < reveladas || letra === " ";
    return { texto: revelada ? letra : ruido[i], revelada };
  });
}

type Letra = ReturnType<typeof useNomeCifrado>[number];

const Letras = ({ letras, corLetra }: { letras: Letra[]; corLetra: string }) => (
  <>
    {letras.map((l, i) => (
      <span key={i} className={l.revelada ? corLetra : undefined}>
        {l.texto}
      </span>
    ))}
  </>
);

/**
 * Assinatura do rodapé. No computador decifra com mouse ou teclado; no toque
 * decifra sozinha ao aparecer e fica aberta.
 */
export function AssinaturaRodape({ href }: { href: string }) {
  const [ref, naTela] = useNaTela<HTMLAnchorElement>();
  const [apontada, setApontada] = useState(false);
  const [abertaNoToque, setAbertaNoToque] = useState(false);
  const letras = useNomeCifrado(apontada || abertaNoToque, naTela);

  useEffect(() => {
    if (!naTela || !consulta("(hover: none)")) return;
    const espera = window.setTimeout(() => setAbertaNoToque(true), 1000);
    return () => window.clearTimeout(espera);
  }, [naTela]);

  return (
    <a
      ref={ref}
      href={href}
      title="Site desenvolvido por Pietra Cancian Martin — fale comigo para o seu projeto"
      aria-label="Site desenvolvido por Pietra Cancian Martin"
      onMouseEnter={() => setApontada(true)}
      onMouseLeave={() => setApontada(false)}
      onFocus={() => setApontada(true)}
      onBlur={() => setApontada(false)}
      className="inline-flex items-center gap-1.5 rounded text-sm text-zinc-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cta/50"
    >
      <span aria-hidden="true">feito por</span>
      <span aria-hidden="true" className="font-mono text-cyan-600 dark:text-cyan-400 whitespace-pre">
        &lt;
        <Letras letras={letras} corLetra="text-zinc-900 dark:text-white" />
        {" "}/&gt;
      </span>
    </a>
  );
}

/** Versão grande da hero: os símbolos se transformam no nome em ciclo. */
export function NomeCifrado({
  tamanho,
  corTag = "text-accent-cta",
  corLetra = "text-text-primary",
}: {
  tamanho: string;
  corTag?: string;
  corLetra?: string;
}) {
  const [ref, naTela] = useNaTela<HTMLDivElement>();
  const [aberto, setAberto] = useState(false);
  const letras = useNomeCifrado(aberto, naTela);

  useEffect(() => {
    if (!naTela) return;
    // O nome fica bem mais tempo legível do que embaralhado.
    const espera = window.setTimeout(
      () => setAberto((a) => !a),
      aberto ? 6000 : 1400,
    );
    return () => window.clearTimeout(espera);
  }, [aberto, naTela]);

  const [primeiro] = NOME.split(" ");

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Pietra Martin"
      className={`font-mono font-bold ${tamanho} text-left leading-tight whitespace-pre select-none ${corTag}`}
    >
      <div aria-hidden="true">
        &lt;
        <Letras letras={letras.slice(0, primeiro.length)} corLetra={corLetra} />
      </div>
      <div aria-hidden="true">
        {" "}
        <Letras letras={letras.slice(primeiro.length + 1)} corLetra={corLetra} />
        /&gt;
      </div>
    </div>
  );
}
