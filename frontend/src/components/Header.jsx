import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-[100] bg-bgColor/80 backdrop-blur-md border-b border-earth-light/20">
      <div className="section-container h-24 flex justify-between items-center">
        <Link
          to="/"
          className="text-3xl font-display font-bold text-primary tracking-tight"
        >
          EcoCraft<span className="text-sage">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          <Link className="text-sm font-medium hover:text-sage transition-colors" to="/about">
            The Mission
          </Link>
          <Link className="text-sm font-medium hover:text-sage transition-colors" to="/upload">
            Conscious Creation
          </Link>
          <div className="h-4 w-px bg-earth-light/50" />
          <Link className="text-sm font-medium hover:text-sage transition-colors" to="/login">
            Login
          </Link>
          <Link className="btn-premium bg-primary text-white text-sm" to="/register">
            Join the Journey
          </Link>
        </nav>
      </div>
    </header>
  );
}
