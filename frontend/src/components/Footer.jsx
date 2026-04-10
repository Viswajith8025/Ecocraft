import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-24 pb-12">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2 space-y-8">
            <Link
              to="/"
              className="text-3xl font-display font-bold text-white tracking-tight"
            >
              EcoCraft<span className="text-sage">.</span>
            </Link>
            <p className="text-white/60 text-lg max-w-md leading-relaxed font-light">
              We believe that conscious living begins with small, meaningful changes. 
              Our mission is to help you transform waste into wonder through the power 
              of creative recycling and AI-driven inspiration.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-sage font-bold text-xs uppercase tracking-widest">Platform</h4>
            <nav className="flex flex-col gap-4">
              <Link to="/about" className="text-white/80 hover:text-white transition-colors">The Mission</Link>
              <Link to="/upload" className="text-white/80 hover:text-white transition-colors">Conscious Creation</Link>
              <Link to="/dashboard" className="text-white/80 hover:text-white transition-colors">Your Studio</Link>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-sage font-bold text-xs uppercase tracking-widest">Connect</h4>
            <div className="flex flex-col gap-4">
              <p className="text-white/80">Support: hello@ecocraft.com</p>
              <p className="text-white/80 font-light">Join our sustainable community for weekly inspiration.</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm font-light">
            © {new Date().getFullYear()} EcoCraft. All rights reserved. 
          </p>
          <div className="flex gap-8">
            <Link to="#" className="text-white/40 text-xs hover:text-sage transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-white/40 text-xs hover:text-sage transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
