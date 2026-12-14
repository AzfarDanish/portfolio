import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  const emailPlain = profile.links.email.replace("mailto:", "");

  return (
    <footer className="bg-ink text-paper px-6 md:px-10 lg:px-16 pb-8 pt-10 md:pt-14">
      <div className="mx-auto max-w-[1600px]">
        <div className="border-t border-[#2A2A2A] pt-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="font-display text-[1.75rem] md:text-[2rem] uppercase leading-none tracking-wide text-paper">
              Azfar Danish
            </p>
            <p className="mt-3 text-[0.8125rem] text-[#888] tracking-wide">
              Software builder based in Malaysia
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.75rem] tracking-[0.14em] uppercase text-[#999] hover:text-paper transition-colors duration-200"
            >
              GitHub
            </a>
            <a
              href={profile.links.email}
              className="text-[0.75rem] tracking-[0.14em] uppercase text-[#999] hover:text-paper transition-colors duration-200"
            >
              Email
            </a>
            <a
              href={`https://wa.me/${profile.links.whatsapp.startsWith("0") ? "60" + profile.links.whatsapp.slice(1) : profile.links.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.75rem] tracking-[0.14em] uppercase text-[#999] hover:text-paper transition-colors duration-200"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[0.6875rem] tracking-[0.14em] uppercase text-[#666]">
            &copy; {year} Azfar Danish
          </p>
          <p className="text-[0.6875rem] tracking-[0.14em] uppercase text-[#666]">
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
