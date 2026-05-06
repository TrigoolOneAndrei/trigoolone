import Image from "next/image";

export function StoreHeader() {
  return (
    <header className="border-b border-orange-500/70 bg-black">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-2 md:py-4">
        <div className="flex w-full flex-col items-center gap-2 text-center md:flex-row md:justify-between md:text-left">
          <Image
            src="/logo.png"
            alt="TrigoolOne"
            width={150}
            height={42}
            priority
            className="h-auto w-[120px] object-contain md:w-[170px]"
          />
          <div className="flex flex-col items-center md:items-end">
            <span className="text-lg font-extrabold tracking-[0.22em] text-orange-500 uppercase md:text-xl">
              CATÁLOGO
            </span>
            <p className="mt-1 text-xs text-zinc-400 md:text-sm">
              Performance e estilo para o seu dia a dia.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

