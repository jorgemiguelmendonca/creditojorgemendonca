import Image from "next/image";

export default function Credibilidade() {
  return (
    <section
      aria-labelledby="perfil-giuseppe-maino"
      className="bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-32 w-32 border-b border-l border-[#006f34]"
            />

            <div className="relative aspect-4/5 overflow-hidden bg-[#EAF1F4]">
              <Image
                src="/maino-giuseppe.webp"
                alt="Giuseppe Maino"
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-20 w-20 border-r border-t border-[#147D86]"
            />
          </div>

          <div>
            <span className="font-(family-name:--font-inter) text-sm font-semibold uppercase tracking-[0.18em] text-[#006f34]">
              Perfil institucional
            </span>

            <h2
              id="perfil-giuseppe-maino"
              className="mt-5 font-(family-name:--font-manrope) text-4xl leading-[1.05] tracking-[-0.035em] text-[#102A43] md:text-5xl"
            >
              Giuseppe Maino
            </h2>

            <p className="mt-4 font-(family-name:--font-inter) text-lg font-semibold leading-7 text-[#102A43]">
              Presidente do Conselho de Administração da Iccrea Banca
            </p>

            <p className="mt-5 max-w-2xl font-(family-name:--font-inter) text-[17px] leading-8 text-[#435466]">
              Giuseppe Maino foi reconduzido à presidência do Conselho de
              Administração da Iccrea Banca para o mandato de 2025 a 2027. A
              Iccrea Banca é a instituição que lidera o Grupo BCC Iccrea.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-[#D8E2E7] pt-10 lg:mt-20">
          <span className="font-(family-name:--font-inter) text-xs font-semibold uppercase tracking-[0.18em] text-[#006f34]">
            Acompanhamento dos pedidos
          </span>

          <h3 className="mt-3 font-(family-name:--font-manrope) text-2xl font-bold tracking-[-0.02em] text-[#102A43]">
            Banca Centropadana Credito Cooperativo
          </h3>

          <div className="mt-4 max-w-3xl space-y-4 font-(family-name:--font-inter) text-base leading-7 text-[#435466]">
            <p>
              Jorge Mendonça, consultor de crédito internacional, acompanha os
              pedidos de financiamento recebidos através deste site, no âmbito
              da parceria com a Banca Centropadana Credito Cooperativo. O
              acompanhamento inclui o esclarecimento das etapas e da
              documentação necessária.
            </p>

            <p>
              O site recebe pedidos de financiamento a partir de{" "}
              <strong className="text-[#102A43]">30.000 €</strong> para
              particulares e empresas. Cada pedido está sujeito à análise e à
              decisão da instituição de crédito responsável. A instituição
              responsável e as condições aplicáveis serão identificadas por
              escrito antes de o cliente tomar uma decisão.
            </p>
          </div>

          <div className="mt-6 max-w-3xl border-l-2 border-[#006f34] bg-[#EAF1F4] px-6 py-5">
            <p className="font-(family-name:--font-inter) text-sm leading-6 text-[#435466]">
              A apresentação de um pedido não garante aprovação, prazo ou
              condições específicas de financiamento.
            </p>
          </div>

          <a
            href="https://www.centropadana.bcc.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center rounded-md bg-[#006f34] px-5 py-3 font-(family-name:--font-inter) text-sm font-medium text-white transition hover:bg-[#00582a]"
          >
            Conhecer a Banca Centropadana
          </a>
        </div>
      </div>
    </section>
  );
}
