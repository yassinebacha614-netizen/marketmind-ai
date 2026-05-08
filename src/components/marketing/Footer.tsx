import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="size-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600" />
              <span className="font-bold text-white">MarketMind</span>
            </div>
            <p className="text-sm text-white/40">
              AI-powered marketing intelligence platform.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Product</h4>
            <ul className="space-y-2">
              <li><Link href="#features" className="text-sm text-white/40 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="text-sm text-white/40 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Changelog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Company</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">About</Link></li>
              <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-3">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} MarketMind AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
