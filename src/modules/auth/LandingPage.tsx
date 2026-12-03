import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Download, QrCode, ScanLine, Share2, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/core/ui/Button';

const benefits = ['One clean link for your whole story', 'Private by default, public when you choose', 'Built for phones, ready to share'];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-bq-bg">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-bq-dark shadow-[3px_3px_0_0_#c9f03d]">
            <Zap size={17} className="text-lime-300" />
          </div>
          <span className="font-display text-xl font-bold">BioQR</span>
        </Link>
        <nav className="flex items-center gap-3">
          <a href="/download" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-black/60 transition-colors hover:bg-black/5 hover:text-black sm:flex sm:items-center sm:gap-1.5"><Download size={14} /> Download App</a>
          <Link to="/login" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-black/60 transition-colors hover:bg-black/5 hover:text-black sm:block">Log in</Link>
          <Link to="/signup"><Button size="sm" variant="dark">Get started <ArrowRight size={14} /></Button></Link>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-20 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-24">
          <div className="relative z-10 animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold shadow-sm">
              <span className="h-2 w-2 rounded-full bg-lime-500" /> Your identity, simplified
            </div>
            <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[5.7rem]">
              Make your<br />
              <span className="relative inline-block text-lime-600">first impression</span><br />
              unforgettable.
            </h1>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-black/55 sm:text-lg">
              BioQR turns your biodata, resume and contact details into one beautiful profile you can share anywhere.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link to="/signup"><Button size="lg" variant="dark">Create your profile <ArrowUpRight size={18} /></Button></Link>
              <Link to="/login" className="text-sm font-semibold text-black/55 underline decoration-black/20 underline-offset-4 hover:text-black">I already have an account</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3">
              {benefits.map((benefit) => <div key={benefit} className="flex items-center gap-2 text-xs font-medium text-black/50"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-lime-300 text-black"><Check size={10} strokeWidth={3} /></span>{benefit}</div>)}
            </div>
          </div>

          <div className="relative mt-16 animate-fade-up [animation-delay:150ms] lg:mt-0">
            <div className="absolute -right-3 -top-8 hidden rotate-6 rounded-2xl border border-black/10 bg-white px-3 py-2 text-xs font-semibold shadow-lg sm:flex sm:items-center sm:gap-2"><Sparkles size={13} className="text-lime-600" /> Looks like you.</div>
            <div className="relative mx-auto max-w-md rotate-2 rounded-[2rem] bg-bq-dark p-3 shadow-[14px_16px_0_0_#c9f03d] transition-transform duration-500 hover:rotate-0">
              <div className="overflow-hidden rounded-[1.5rem] bg-white">
                <div className="relative h-32 bg-lime-300 p-5">
                  <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-black text-lime-300"><QrCode size={23} /></div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/50">BIO / 001</p>
                  <div className="absolute -bottom-9 left-5 flex h-18 w-18 items-center justify-center rounded-2xl border-4 border-white bg-bq-dark font-display text-3xl font-bold text-lime-300">A</div>
                </div>
                <div className="p-5 pt-14">
                  <p className="font-display text-2xl font-bold">Alex Morgan</p>
                  <p className="mt-1 text-sm text-black/50">Product designer · New York</p>
                  <p className="mt-5 text-sm leading-relaxed text-black/65">I make useful things feel simple. Currently shaping digital products at the intersection of people and technology.</p>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-bq-bg p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-black/35">Experience</p><p className="mt-1 text-sm font-semibold">7+ years</p></div>
                    <div className="rounded-xl bg-bq-bg p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-black/35">Available</p><p className="mt-1 text-sm font-semibold text-lime-600">For work</p></div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-black/8 pt-4"><div className="flex gap-1.5"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white"><Share2 size={12} /></span><span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime-200 text-black"><ScanLine size={12} /></span></div><span className="text-[10px] font-semibold uppercase tracking-wider text-black/35">Scan to connect</span></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-12 -left-5 -z-0 hidden h-28 w-28 rounded-full border border-black/10 sm:block" />
          </div>
        </section>

        <section className="bg-bq-dark px-5 py-16 text-white sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-300">Less clutter. More you.</p><h2 className="max-w-lg font-display text-4xl font-bold leading-tight sm:text-5xl">Everything that matters. Nothing that doesn't.</h2></div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[['01', 'Build once', 'Add your story, experience, links and the details you want people to remember.'], ['02', 'Share everywhere', 'One link works on your resume, social bio, email signature or QR code.'], ['03', 'Stay in control', 'Choose exactly what is visible. Update it once, wherever you shared it.']].map(([number, title, copy]) => <div key={number} className="border-t border-white/20 pt-4"><p className="font-display text-3xl font-bold text-lime-300">{number}</p><h3 className="mt-4 text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-white/50">{copy}</p></div>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl items-center justify-between px-5 py-7 text-xs text-black/35 sm:px-8"><span className="font-display font-bold text-black/60">BioQR</span><span>Make your mark.</span></footer>
    </div>
  );
}
