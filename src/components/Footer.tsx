import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-10 border-t border-white/5 bg-surface mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-10 md:px-20 max-w-7xl mx-auto opacity-80 hover:opacity-100 transition-all">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-headline-md text-headline-md text-primary-fixed-dim font-bold tracking-tighter uppercase">S.Giri</span>
          <span className="font-body-md text-body-md text-on-surface-variant">© 2024 SHREY  KUMAR GIRI • AKGEC IT</span>
        </div>
        <div className="flex gap-8">
          <Link href="https://github.com/giri-shrey-2201/" target="_blank" className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed-dim transition-all">GitHub</Link>
          <Link href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed-dim transition-all">LeetCode</Link>
          <Link href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary-fixed-dim transition-all">LinkedIn</Link>
        </div>
      </div>
    </footer>
  );
}
