"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Produto = {
  nome: string | null;
  preco: number | null;
  tamanhos: string | null;
  categoria: string | null;
  imagem_url: string | null;
  descricao: string | null;
};

const CATEGORIAS = [
  "PROMOÇÕES",
  "CAMISAS MULTIMARCAS",
  "DRY-FIT",
  "CAMISAS DE FUTEBOL",
  "BERMUDAS E CUECAS",
  "PIJAMAS FEMININOS",
  "ACESSÓRIOS",
  "CHINELOS PREMIUM",
  "MEIAS ADULTO E INFANTIL",
] as const;

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function buildWhatsappHref(
  produtoNome: string,
  precoNumero: number | null,
  tamanhos: string,
) {
  const phone = "5511991663936";
  const valor =
    typeof precoNumero === "number"
      ? `R$ ${precoNumero.toFixed(2).replace(".", ",")}`
      : "sob consulta";
  const text = `Olá! Tenho interesse no produto: ${produtoNome} no valor de ${valor}. Tamanhos disponíveis: ${tamanhos}.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export default function Home() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("PROMOÇÕES");
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("produtos")
        .select("nome, preco, tamanhos, categoria, imagem_url, descricao")
        .order("nome", { ascending: true });

      if (!isMounted) return;

      if (error) {
        setError(error.message ?? "Erro ao carregar produtos.");
        setProdutos([]);
      } else {
        setProdutos((data ?? []) as Produto[]);
      }
      setLoading(false);
    }

    void load();
    return () => {
      isMounted = false;
    };
  }, []);

  const produtosFiltrados = useMemo(() => {
    if (categoriaAtiva === "PROMOÇÕES") {
      return produtos.filter((p) => {
        const descricao = (p.descricao ?? "").toLowerCase();
        return descricao.includes("promoção");
      });
    }

    return produtos.filter((p) => {
      const categoria = (p.categoria ?? "").toUpperCase();

      if (categoriaAtiva === "CHINELOS PREMIUM") {
        return (
          categoria === "CHINELOS PREMIUM" ||
          categoria === "CHINELOS E MEIAS ADULTO E INFANTIL"
        );
      }

      if (categoriaAtiva === "MEIAS ADULTO E INFANTIL") {
        return (
          categoria === "MEIAS ADULTO E INFANTIL" ||
          categoria === "CHINELOS E MEIAS ADULTO E INFANTIL"
        );
      }

      return categoria === categoriaAtiva;
    });
  }, [categoriaAtiva, produtos]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <section className="mb-8">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3 pb-2">
          {CATEGORIAS.map((categoria) => (
            <button
              key={categoria}
              type="button"
              onClick={() => setCategoriaAtiva(categoria)}
              className={[
                "min-h-10 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[10px] font-semibold tracking-wide transition sm:min-h-11 sm:px-4 sm:py-2 sm:text-sm",
                categoriaAtiva === categoria
                  ? "border-orange-500 bg-orange-500 text-black"
                  : "border-orange-500/35 bg-black text-orange-400 hover:border-orange-500/70 hover:text-orange-300",
              ].join(" ")}
            >
              {categoria}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-zinc-400 sm:text-sm sm:text-zinc-300">
          Conforto e desempenho em cada peça. Escolha sua peça e faça seu
          pedido em minutos.
        </p>
      </section>

      {loading ? (
        <div className="rounded-2xl border border-orange-500/20 bg-zinc-950 p-6 text-sm text-zinc-300">
          Carregando produtos…
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-orange-500/30 bg-zinc-950 p-6 text-sm text-orange-200">
          {error}
        </div>
      ) : produtosFiltrados.length === 0 ? (
        <div className="rounded-2xl border border-orange-500/20 bg-zinc-950 p-6 text-sm text-zinc-300">
          Nenhum produto encontrado nessa categoria.
        </div>
      ) : (
        <section className="grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {produtosFiltrados.map((p, idx) => {
            const nome = p.nome?.trim() || "Produto";
            const preco =
              typeof p.preco === "number" ? money.format(p.preco) : null;
            const tamanhos = p.tamanhos?.trim() || "Consulte";
            const categoria = p.categoria?.trim() || "Sem categoria";

            return (
              <article
                key={`${nome}-${idx}`}
                className="group overflow-hidden rounded-3xl border border-orange-500/20 bg-black/35 shadow-[0_0_0_1px_rgba(249,115,22,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-orange-500/70 hover:shadow-[0_0_0_1px_rgba(249,115,22,0.30),0_22px_70px_rgba(0,0,0,0.55)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                  {p.imagem_url ? (
                    <Image
                      src={p.imagem_url}
                      alt={nome}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
                      Sem imagem
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 to-transparent" />
                </div>

                <div className="flex flex-col gap-3 p-4 pb-5">
                  <div className="space-y-1 text-left">
                    <h2 className="line-clamp-2 min-h-10 text-base font-bold leading-5 text-white sm:min-h-12 sm:text-lg">
                      {nome}
                    </h2>
                    {preco ? (
                      <p className="text-center text-base font-bold tracking-wide text-orange-500 sm:text-lg">
                        {preco}
                      </p>
                    ) : (
                      <p className="text-center text-sm text-zinc-400">
                        Preço sob consulta
                      </p>
                    )}
                    <p className="text-sm text-zinc-300">
                      Tamanho disponível: {tamanhos}
                    </p>
                    <p className="text-xs tracking-wide text-zinc-400">
                      {categoria}
                    </p>
                  </div>

                  <a
                    href={buildWhatsappHref(nome, p.preco, tamanhos)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 text-sm font-extrabold tracking-wide text-white transition-colors hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <svg
                      viewBox="0 0 32 32"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M19.11 17.2c-.25-.13-1.47-.73-1.7-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.09-.17.04-.32-.02-.44-.06-.13-.57-1.37-.78-1.88-.2-.48-.41-.41-.57-.42h-.49c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.61c.13.17 1.77 2.7 4.28 3.79.6.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z"
                      />
                      <path
                        fill="currentColor"
                        d="M16.03 3.2C9.3 3.2 3.83 8.67 3.83 15.4c0 2.37.7 4.68 2.03 6.65L4 28.8l6.92-1.81a12.1 12.1 0 0 0 5.11 1.14c6.73 0 12.2-5.47 12.2-12.2S22.76 3.2 16.03 3.2Zm0 21.86c-1.65 0-3.27-.42-4.71-1.21l-.34-.19-4.11 1.07 1.1-3.99-.22-.38a9.65 9.65 0 0 1-1.5-5.06c0-5.35 4.36-9.71 9.71-9.71s9.71 4.36 9.71 9.71-4.36 9.71-9.71 9.71Z"
                      />
                    </svg>
                    Pedir no WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
