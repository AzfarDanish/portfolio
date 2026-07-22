import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e2e2e2] py-12 px-6 md:px-12 lg:px-16 w-full">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left */}
        <div>
          <span className="font-mono text-sm text-ink">
            azfar<span className="text-accent">.</span>
          </span>
          <p className="font-mono text-xs text-muted mt-1">
            &copy; {year} — Built with Next.js & TypeScript
          </p>
        </div>

        {/* Right: links */}
        <div className="flex items-center gap-6">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.links.email}
            className="font-mono text-xs text-muted hover:text-accent transition-colors"
          >
            Email
          </a>
          <a
            href="#"
            className="font-mono text-xs text-muted hover:text-accent transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
