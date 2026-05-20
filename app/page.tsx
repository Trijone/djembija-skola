import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20">
        <Image
          src="/dun-dun.png"
          alt="Ритмички простор са западноафричким инструментима"
          fill
          priority
          className="object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-stone-950/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7c2d12_0%,transparent_35%),radial-gradient(circle_at_bottom_right,#451a03_0%,transparent_35%)] opacity-80" />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-amber-400">
            ритам • традиција • заједница
          </p>

          <h1 className="mb-5 text-5xl font-black tracking-tight text-amber-100 md:text-7xl">
            КУД ЂЕМБИЈА
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-2xl font-semibold leading-tight text-amber-300 md:text-4xl">
            школа западноафричких ритмова
          </p>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-stone-300 md:text-xl">
            Уђи у свет ђембета, Дун Дун бубњева, полиритмије и заједничког
            свирања. Учимо ритам кроз праксу, слушање, покрет и групну
            енергију.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#kontakt"
              className="rounded-full bg-amber-500 px-8 py-4 text-lg font-bold text-stone-950 shadow-xl shadow-amber-950/40 transition hover:bg-amber-400"
            >
              Пријави се на час
            </a>

            <a
              href="#program"
              className="rounded-full border border-amber-500/50 px-8 py-4 text-lg font-semibold text-amber-200 transition hover:border-amber-300 hover:bg-amber-500/10"
            >
              Погледај програм
            </a>
          </div>
        </div>
      </section>

      <section id="program" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
              програм
            </p>

            <h2 className="text-4xl font-bold text-amber-100 md:text-5xl">
              Шта се учи у школи
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card
              title="О школи"
              text="КУД ЂЕМБИЈА је школа западноафричких ритмова намењена свима који желе да науче основе ђембета, групног свирања, полиритмије и музичке комуникације."
            />

            <Card
              title="Часови"
              text="Часови су прилагођени почетницима, деци, одраслима и музичарима који желе да прошире своје ритмичко знање. Ради се кроз основне ударце, ритмичке обрасце и заједничко свирање."
            />

            <Card
              title="Радионице"
              text="Организујемо индивидуалне часове, групне радионице, школске програме, тим-билдинг радионице и музичке сусрете засноване на ритму, слушању и сарадњи."
            />

            <Card
              title="Зашто западноафрички ритмови?"
              text="Западноафрички ритмови развијају концентрацију, координацију, осећај за пулс, слушање других, колективну динамику и радост заједничког музицирања."
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <ImagePanel src="/hero-djembija.png" alt="Ђембе бубањ" />

          <div className="rounded-[2rem] border border-amber-700/30 bg-stone-900/70 p-8 shadow-2xl md:p-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
              инструменти
            </p>

            <h2 className="mb-6 text-4xl font-bold text-amber-100">
              Ђембе, Дун Дун и пратеће перкусије
            </h2>

            <div className="space-y-6">
              <Feature
                number="01"
                title="Ђембе"
                text="Основни ударци, тон, слеп, бас, техника руку и стабилан пулс."
              />

              <Feature
                number="02"
                title="Дун Дун"
                text="Пратећи бубњеви који држе основу ритма, циклус и снагу групног свирања."
              />

              <Feature
                number="03"
                title="Групно свирање"
                text="Слушање, одговорност у ансамблу, динамика и музичка комуникација."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
              галерија
            </p>

            <h2 className="text-4xl font-bold text-amber-100 md:text-5xl">
              Инструменти западноафричког ритма
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <GalleryImage
              src="/hero-djembija.png"
              alt="Ђембе"
              title="Ђембе"
            />

            <GalleryImage
              src="/djembe.png"
              alt="Дун Дун бубњеви"
              title="Дун Дун"
            />

            <GalleryImage
              src="/dun-dun.png"
              alt="Ритмички простор са инструментима"
              title="Ритмички простор"
            />

            <GalleryImage
              src="/detalj-djembe.png"
              alt="Детаљ ђембета"
              title="Детаљ ђембета"
            />

            <GalleryImage
              src="/perkusije.png"
              alt="Балафон"
              title="Балафон"
            />

            <GalleryImage
              src="/balafon.png"
              alt="Пратеће перкусије"
              title="Пратеће перкусије"
            />
          </div>
        </div>
      </section>

      <section id="kontakt" className="px-6 pb-24 pt-10">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-amber-700/40 bg-stone-900 p-8 shadow-2xl md:p-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            контакт
          </p>

          <h2 className="mb-8 text-4xl font-bold text-amber-100">
            Пријава и информације
          </h2>

          <div className="space-y-4 text-lg leading-8 text-stone-300">
            <p>
              <strong className="text-amber-200">Име школе:</strong> КУД ЂЕМБИЈА
            </p>

            <p>
              <strong className="text-amber-200">Програм:</strong> школа
              западноафричких ритмова
            </p>

            <p>
              <strong className="text-amber-200">Локација:</strong> Београд / по договору
            </p>

            <p>
              <strong className="text-amber-200">Телефон:</strong> [унети број]
            </p>

            <p>
              <strong className="text-amber-200">E-mail:</strong> [унети имејл]
            </p>
          </div>

          <div className="mt-10 rounded-3xl bg-stone-950/70 p-6 text-stone-300">
            <p className="text-lg leading-8">
              За пробни час, групну радионицу или сарадњу са школама,
              културним центрима и организацијама, пошаљите поруку са кратким
              описом потреба и жељеним термином.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-[2rem] border border-stone-800 bg-stone-900/90 p-8 shadow-xl transition hover:border-amber-600/70 hover:bg-stone-900">
      <h3 className="mb-4 text-2xl font-bold text-amber-300">{title}</h3>
      <p className="text-lg leading-8 text-stone-300">{text}</p>
    </article>
  );
}

function Feature({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div>
      <p className="mb-2 text-3xl font-black text-amber-500/60">{number}</p>
      <h3 className="mb-2 text-2xl font-bold text-amber-200">{title}</h3>
      <p className="text-lg leading-8 text-stone-300">{text}</p>
    </div>
  );
}

function ImagePanel({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-amber-700/30 bg-stone-900 shadow-2xl">
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}

function GalleryImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-stone-800 bg-stone-900 shadow-xl">
      <div className="relative h-72">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-amber-300">{title}</h3>
      </div>
    </article>
  );
}