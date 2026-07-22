import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-black text-white py-16 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          <div>
            <p className="text-lg font-bold tracking-tight">azfar<span className="text-blue">.</span></p>
            <p className="text-sm text-white/40 mt-1">Malaysian CS undergrad who ships.</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm text-white/50 hover:text-white transition-colors">About</a>
            <a href="#services" className="text-sm text-white/50 hover:text-white transition-colors">Services</a>
            <a href="#projects" className="text-sm text-white/50 hover:text-white transition-colors">Work</a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white transition-colors">GitHub</a>
            <a href={profile.links.email} className="text-sm text-white/50 hover:text-white transition-colors">Email</a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-white/30">&copy; {year}</p>
          <p className="text-sm text-white/30">Built with Next.js by hand, not by AI.</p>
        </div>
      </div>
    </footer>
  );
}
