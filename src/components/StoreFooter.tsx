import Image from "next/image";
import type React from "react";

function PixIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path
        d="M24.2 10.6c2.1 0 4.2.8 5.7 2.4l2.1 2.1c.4.4 1 .4 1.4 0l2.1-2.1a8 8 0 0 1 5.7-2.4h7.2L36.7 22.3a6.6 6.6 0 0 1-9.4 0L15.6 10.6h8.6Z"
        fill="currentColor"
      />
      <path
        d="M53.4 16.6v8.6L41.7 36.9a6.6 6.6 0 0 1-9.4 0l-.3-.3-.3.3a6.6 6.6 0 0 1-9.4 0L10.6 25.2v-8.6l13.7 13.7a8.6 8.6 0 0 0 12.1 0l17-17Z"
        fill="currentColor"
        opacity=".9"
      />
      <path
        d="M10.6 38.8v-8.6l11.7 11.7a6.6 6.6 0 0 0 9.4 0l.3-.3.3.3a6.6 6.6 0 0 0 9.4 0l11.7-11.7v8.6L39.8 52.4a8 8 0 0 1-5.7 2.4h-4.2a8 8 0 0 1-5.7-2.4L10.6 38.8Z"
        fill="currentColor"
        opacity=".85"
      />
    </svg>
  );
}

function CardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 9h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7 15.5h3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StoreFooter() {
  return (
    <footer className="mt-14 border-t border-orange-500/20 bg-black">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-4 text-center sm:justify-start sm:text-left">
          <Image
            src="/logo.png"
            alt="TrigoolOne"
            width={160}
            height={44}
          />
          <div className="text-sm text-zinc-400">
            <div className="font-semibold tracking-wide text-zinc-200">
              TrigoolOne
            </div>
            <div className="mt-1">⭐ Produtos premium • Pedido via WhatsApp</div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 text-zinc-300 sm:flex-row">
          <span className="text-xs tracking-widest text-zinc-500 uppercase">
            FORMAS DE PAGAMENTO
          </span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-black/40 px-3 py-1.5 text-xs text-orange-200 backdrop-blur">
              <PixIcon className="h-4 w-4 text-orange-400" />
              PIX
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-black/40 px-3 py-1.5 text-xs text-orange-200 backdrop-blur">
              <CardIcon className="h-4 w-4 text-orange-400" />
              Cartões
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

