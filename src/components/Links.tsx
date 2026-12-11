import { Github, Linkedin, FileText, Globe, ArrowRight, Calculator, Code, MessageCircle } from "lucide-react";
import StarBorder from "./StarBorder";
import FloatingLines from "./FloatingLines";
import { AssinaturaRodape, NomeCifrado } from "./AssinaturaCodigo";

const WHATSAPP =
  "https://wa.me/5515992416473?text=" +
  encodeURIComponent("Olá, Pietra! Vim pelo seu link do Instagram e queria falar sobre um projeto.");

const ROXO = "#6E5CF4";

// Ordem por intenção comercial: quem chega aqui vem do Instagram e a maioria
// quer contratar, não conhecer currículo. Orçamento e WhatsApp primeiro.
const principais = [
  {
    title: "Quanto custa o seu site?",
    subtitle: "Estimativa em 1 minuto, sem compromisso",
    href: "/orcamento",
    icon: Calculator,
    isInternal: true,
  },
  {
    title: "Falar no WhatsApp",
    subtitle: "Resposta mais rápida",
    href: WHATSAPP,
    icon: MessageCircle,
  },
];

const trabalho = [
  {
    title: "Projetos",
    subtitle: "Lojas, sites e automações já entregues",
    href: "/projetos",
    icon: Code,
    isInternal: true,
  },
  {
    title: "Portfólio",
    subtitle: "Quem sou e como trabalho",
    href: "/",
    icon: Globe,
    isInternal: true,
  },
];

const outros = [
  { title: "GitHub", href: "https://github.com/Picancianmartin", icon: Github },
  { title: "LinkedIn", href: "https://www.linkedin.com/in/martinpietra/", icon: Linkedin },
  { title: "Currículo", href: "/curriculo-pietra-martin.pdf", icon: FileText },
];

type Item = (typeof principais)[number] & { isInternal?: boolean };

const Rotulo = ({ children }: { children: string }) => (
  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">
    <span className="text-[#7BBCFE]">//</span> {children}
  </p>
);

function Cartao({ item, destaque }: { item: Item; destaque?: boolean }) {
  return (
    <StarBorder
      as="a"
      href={item.href}
      target={!item.isInternal ? "_blank" : undefined}
      rel={!item.isInternal ? "noreferrer" : undefined}
      color={ROXO}
      className={`w-full block backdrop-blur-sm cursor-pointer ${destaque ? "bg-[#6E5CF4]/15" : "bg-black/40"}`}
    >
      <div className="flex items-center gap-4 w-full px-1">
        <div
          className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center transition-all duration-300 ${
            destaque
              ? "bg-[#6E5CF4] text-white shadow-lg shadow-[#6E5CF4]/40"
              : "bg-white/5 text-gray-400 group-hover:text-[#6E5CF4] group-hover:bg-white/10"
          }`}
        >
          <item.icon className="h-5 w-5" />
        </div>
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-100 group-hover:text-[#7BBCFE] transition-colors duration-300">
              {item.title}
            </p>
            <ArrowRight className="h-4 w-4 text-gray-500 group-hover:text-[#7BBCFE] group-hover:translate-x-1 transition-all duration-300" />
          </div>
          <p className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
            {item.subtitle}
          </p>
        </div>
      </div>
    </StarBorder>
  );
}

export default function Links() {
  return (
    <main className="min-h-screen bg-black relative overflow-hidden flex flex-col items-center py-10 px-4">
      <div className="absolute inset-0 z-0 opacity-60">
        <FloatingLines
          linesGradient={[ROXO, "#3A99FF", "#7BBCFE"]}
          animationSpeed={0.5}
          interactive={true}
        />
      </div>

      <div className="relative z-10 w-full max-w-xl mx-auto">
        {/* Cabeçalho em forma de janela de terminal, com a assinatura decifrando */}
        <header className="mb-10 overflow-hidden rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md shadow-2xl shadow-[#6E5CF4]/20">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[11px] text-gray-500">pietramartin.dev/links</span>
          </div>

          <div className="px-6 pt-6 pb-7">
            <p className="mb-4 font-mono text-xs text-gray-500">
              <span className="text-[#28c840]">$</span> whoami
            </p>

            <h1 className="sr-only">Pietra Cancian Martin</h1>
            <NomeCifrado
              tamanho="text-4xl sm:text-5xl"
              corTag="text-[#7BBCFE]"
              corLetra="text-white"
            />

            <p className="mt-5 text-sm leading-relaxed text-gray-300">
              Desenvolvedora full stack. Crio <span className="text-white">sites</span>,{" "}
              <span className="text-white">lojas virtuais</span> e{" "}
              <span className="text-white">automações</span> para pequenos negócios.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#28c840]/30 bg-[#28c840]/10 px-3 py-1 font-mono text-[11px] text-[#7ee79a]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28c840] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#28c840]" />
              </span>
              agenda aberta para novos projetos
            </div>
          </div>
        </header>

        <section className="mb-8">
          <Rotulo>comece por aqui</Rotulo>
          <div className="space-y-3">
            {principais.map((item) => (
              <Cartao key={item.title} item={item} destaque />
            ))}
          </div>
        </section>

        <section className="mb-8">
          <Rotulo>meu trabalho</Rotulo>
          <div className="space-y-3">
            {trabalho.map((item) => (
              <Cartao key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section>
          <Rotulo>em outros lugares</Rotulo>
          <div className="grid grid-cols-3 gap-3">
            {outros.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-black/40 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6E5CF4]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E5CF4]/60"
              >
                <item.icon className="h-5 w-5 text-gray-400 transition-colors group-hover:text-[#7BBCFE]" />
                <span className="text-xs font-medium text-gray-300">{item.title}</span>
              </a>
            ))}
          </div>
        </section>

        <footer className="mt-12 flex flex-col items-center gap-2 text-xs text-gray-500">
          <AssinaturaRodape href="/" />
          <p className="font-mono">© {new Date().getFullYear()} Pietra Martin</p>
        </footer>
      </div>
    </main>
  );
}
