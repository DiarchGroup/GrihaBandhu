import Link from "next/link";
import { Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center p-6 text-[#D9D9D9] relative overflow-hidden font-satoshi">
      {/* Decorative ambient glow */}
      <div className="absolute -top-40 -left-40 size-96 rounded-full bg-[#D6A34A]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] size-96 rounded-full bg-[#D6A34A]/5 blur-3xl pointer-events-none" />
      
      {/* Blueprint grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="text-center space-y-6 relative z-10 max-w-md">
        {/* Compass Icon */}
        <div className="mx-auto grid size-20 place-items-center rounded-2xl bg-[#D6A34A] text-[#111111] shadow-xl">
          <Compass className="size-10" />
        </div>

        <div className="space-y-2">
          <span className="font-satoshi text-[10px] font-bold uppercase tracking-widest text-[#D6A34A] bg-[#D6A34A]/10 px-3 py-1 rounded-full border border-[#D6A34A]/15">
            Error Code 404
          </span>
          <h1 className="text-[48px] font-satoshi font-black uppercase tracking-tight text-white leading-tight mt-3">
            Out of Bounds
          </h1>
          <p className="text-sm text-white/50 leading-relaxed max-w-sm mx-auto font-medium">
            This blueprint does not exist. The coordinate point or page you requested is outside the surveyed layout.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#D6A34A] text-[#111111] px-8 text-sm font-bold hover:bg-white hover:scale-[1.02] transition-all cursor-pointer shadow-md"
          >
            <Home className="size-4" />
            Return Home
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 font-mono text-[9px] text-white/20 uppercase tracking-widest">
        Grihabandhu.com // Construction OS
      </div>
    </div>
  );
}
