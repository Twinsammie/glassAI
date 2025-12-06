export default function Footer() {
  return (
    <footer className="mt-12 text-center text-slate-500 text-sm">
      Made with <span className="text-pink-400 font-bold">♥</span> — GlassAI
      demo &copy; {new Date().getFullYear()}
      <div className="mt-2 flex items-center justify-center gap-5">
        <a href="#" className="hover:text-purple-400 transition">
          Docs
        </a>
        <a href="#" className="hover:text-blue-400 transition">
          Support
        </a>
        <a href="#" className="hover:text-cyan-400 transition">
          Envato
        </a>
      </div>
    </footer>
  );
}
