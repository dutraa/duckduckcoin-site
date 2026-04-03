import Image from 'next/image';
import ReadmeEmbed from '@/components/ReadmeEmbed';
import SectionHeading from '@/components/SectionHeading';

const statusItems = [
  {
    label: 'Live height',
    value: '~3421+',
    detail: 'Revival chain advancing from the original 2012 genesis.',
  },
  {
    label: 'Treasury size',
    value: 'Growing',
    detail: 'Community treasury active; swap in a live figure when published.',
  },
  {
    label: 'Mining active',
    value: 'Yes',
    detail: 'Scrypt PoW revival is live and open to participants.',
  },
  {
    label: 'Public nodes live',
    value: 'Yes',
    detail: 'Public connectivity and bootstrap peers are available.',
  },
] as const;

const txid = '7f4f4efa6b8f7cb0d3f5b36f4af1613b3d458cb43219db01a0ec4cae01a4def1';

const navLinks = [
  { href: '#status', label: 'Status' },
  { href: '#proof', label: 'On-Chain Proof' },
  { href: '#run-a-node', label: 'Run a Node' },
  { href: '#get-involved', label: 'Get Involved' },
] as const;

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:28px_28px] opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-scan" />

      <header className="sticky top-0 z-50 border-b border-duck-line bg-black/50 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 lg:px-12">
          <a href="#top" className="flex items-center gap-3 font-black tracking-tight text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-duck-line bg-duck-panel text-lg">
              🦆
            </span>
            <span>DuckDuckCoin</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-duck-mute md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-duck-greenSoft">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="top" className="relative border-b border-duck-line">
        <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:px-10 lg:px-12">
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-duck-line bg-white/5 px-4 py-2 text-sm text-duck-greenSoft shadow-glow">
              <span className="h-2.5 w-2.5 rounded-full bg-duck-green" />
              Revived from genesis in 2026
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl">
              DuckDuckCoin — <span className="text-duck-green">The 2012 Chain</span> That Never Quacked
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-duck-mute md:text-xl">
              A resurrected Scrypt PoW chain with public nodes, on-chain messages, and a no-premine,
              community-owned revival. Retro duck energy, serious infrastructure tone.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#run-a-node"
                className="pixel-corners inline-flex items-center justify-center border border-duck-green bg-duck-green px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-black transition hover:-translate-y-0.5 hover:bg-duck-greenSoft"
              >
                Run a node
              </a>
              <a
                href="https://github.com/dutraa/duckduckcoin"
                target="_blank"
                rel="noreferrer"
                className="pixel-corners inline-flex items-center justify-center border border-duck-orange/70 bg-duck-orange/10 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-duck-orangeSoft transition hover:-translate-y-0.5 hover:border-duck-orange hover:bg-duck-orange/15"
              >
                View GitHub repo
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="pixel-corners border border-duck-line bg-duck-panel/80 p-4 shadow-glow">
                <p className="text-xs uppercase tracking-[0.28em] text-duck-mute">Consensus</p>
                <p className="mt-2 text-2xl font-black text-duck-green">Scrypt PoW</p>
              </div>
              <div className="pixel-corners border border-duck-line bg-duck-panel/80 p-4 shadow-glow">
                <p className="text-xs uppercase tracking-[0.28em] text-duck-mute">Genesis</p>
                <p className="mt-2 text-2xl font-black text-duck-orangeSoft">2012</p>
              </div>
              <div className="pixel-corners border border-duck-line bg-duck-panel/80 p-4 shadow-glow">
                <p className="text-xs uppercase tracking-[0.28em] text-duck-mute">Revival</p>
                <p className="mt-2 text-2xl font-black text-white">2026</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-3 rounded-[2rem] bg-duck-green/10 blur-3xl" />
            <div className="pixel-corners relative overflow-hidden border border-duck-line bg-gradient-to-br from-duck-panel via-black to-duck-panel p-4 shadow-orange">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-duck-green to-transparent" />
              <div className="rounded-[1.75rem] border border-duck-line bg-black/30 p-4">
                <Image
                  src="/duckduckcoin-logo.jpg"
                  alt="DuckDuckCoin logo"
                  width={832}
                  height={832}
                  priority
                  className="mx-auto h-auto w-full rounded-[1.5rem]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-duck-mute">
                <span>Community owned</span>
                <span>No premine</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="status" className="relative border-b border-duck-line px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Current Status"
            title="The duck is back on-chain."
            blurb="Built for credibility first: live chain activity, public connectivity, and a revival story that feels archival instead of hype-only."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {statusItems.map((item) => (
              <div key={item.label} className="pixel-corners border border-duck-line bg-duck-panel/80 p-5 shadow-glow">
                <p className="text-xs uppercase tracking-[0.3em] text-duck-mute">{item.label}</p>
                <p className="mt-3 text-3xl font-black text-white">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-duck-mute">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="border-b border-duck-line px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="On-Chain Proof"
            title="A public breadcrumb from the revival chain."
            blurb="The TXID is wired in now, with a clean placeholder for the first OP_RETURN message and explorer destination."
          />

          <div className="pixel-corners border border-duck-line bg-duck-panel/90 p-6 shadow-orange">
            <div className="rounded-3xl border border-duck-line bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-duck-mute">First OP_RETURN message</p>
              <p className="mt-4 text-lg leading-8 text-white">
                <span className="rounded-md border border-duck-orange/30 bg-duck-orange/10 px-2 py-1 text-duck-orangeSoft">
                  DuckDuckCoin 2026 revival - OG 2012 chain mined from genesis.
                </span>
              </p>
            </div>

            <div className="mt-5 rounded-3xl border border-duck-line bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-duck-mute">TXID</p>
              <p className="mt-3 break-all font-mono text-sm leading-7 text-duck-greenSoft">{txid}</p>
            </div>

            <a
              href="#"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-duck-green transition hover:text-duck-orangeSoft"
            >
              View on explorer
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="run-a-node" className="border-b border-duck-line px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How to Run a Node"
            title="The full README, cleaned up for the web."
            blurb="Directly embedded as formatted markdown so visitors can go from zero to sync without leaving the page."
          />

          <div className="pixel-corners mt-10 border border-duck-line bg-duck-panel/90 p-6 shadow-glow md:p-8">
            <ReadmeEmbed />
          </div>
        </div>
      </section>

      <section id="get-involved" className="px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionHeading
            eyebrow="Get Involved"
            title="Join the revival."
            blurb="Fork the code, run infrastructure, help document chain history, and turn a forgotten 2012 network into a durable community artifact."
          />

          <div className="grid gap-4">
            <a
              href="https://github.com/dutraa/duckduckcoin"
              target="_blank"
              rel="noreferrer"
              className="pixel-corners border border-duck-line bg-duck-panel/80 p-5 transition hover:-translate-y-1 hover:border-duck-green hover:shadow-glow"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-duck-mute">GitHub</p>
              <p className="mt-2 text-2xl font-black text-white">View the repo</p>
              <p className="mt-2 text-sm leading-6 text-duck-mute">Source, bootstrap docs, chain files, and the public revival record.</p>
            </a>

            <a
              href="https://x.com/duckduckcoinz"
              target="_blank"
              rel="noreferrer"
              className="pixel-corners border border-duck-line bg-duck-panel/80 p-5 transition hover:-translate-y-1 hover:border-duck-orange hover:shadow-orange"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-duck-mute">X</p>
              <p className="mt-2 text-2xl font-black text-white">@duckduckcoinz</p>
              <p className="mt-2 text-sm leading-6 text-duck-mute">Follow the chain revival, screenshots, node updates, and community calls.</p>
            </a>

            <div className="pixel-corners border border-duck-green/40 bg-duck-green/10 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-duck-greenSoft">Call to action</p>
              <p className="mt-2 text-2xl font-black text-white">Mine it. Mirror it. Preserve it.</p>
              <p className="mt-2 text-sm leading-6 text-duck-mute">
                This site is structured so you can drop in a live explorer link, treasury number, and verified OP_RETURN copy without redesigning the page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-duck-line bg-black/30 px-6 py-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-duck-mute md:flex-row md:items-center md:justify-between">
          <p>DuckDuckCoin — the 2012 chain revived in 2026.</p>
          <p className="font-semibold text-duck-greenSoft">No premine. Community owned. Duck the future.</p>
        </div>
      </footer>
    </main>
  );
}
