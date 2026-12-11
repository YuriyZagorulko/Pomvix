import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SplashCursor from '@/components/splash-cursor';
export function Hero() {
  return (
    <section className="grid-bg relative overflow-hidden pt-32 pb-12 md:pt-48 md:pb-20">
      <SplashCursor RAINBOW_MODE />
      <div className="orb absolute -right-24 top-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="orb absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-teal-300/[.07] blur-3xl" />
      <div className="shell relative">
        <div className="max-w-5xl reveal">
          <p className="eyebrow mb-7">Software Development Studio</p>
          <h1 className="display-title text-4xl font-semibold sm:text-5xl md:text-6xl">
            Custom Software Development <br className="hidden md:block" />
            <span className="gradient-text">for Your Business</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl">
            We design and build custom web applications, SaaS platforms, and AI-powered features
            that fit the way your business works.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="button button-primary">
              Discuss your project <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="button button-ghost">
              View services
            </Link>
          </div>
        </div>
        <div className="mt-16 hidden items-center gap-5 text-xs uppercase tracking-[.15em] text-slate-500 sm:flex">
          <span className="h-px w-12 bg-slate-700" /> Web applications · SaaS · AI · Backend
        </div>
      </div>
    </section>
  );
}
