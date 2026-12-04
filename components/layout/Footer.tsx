import { navLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="overflow-clip border-t border-white/10">
      <div className="page-container flex flex-col items-center gap-20 py-32 text-center lg:flex-row lg:justify-between lg:py-40 lg:text-left">
        <a href="#home" className="font-display fs-24 tracking-[-0.03em] text-brand">
          Nitro
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-24 gap-y-8 lg:gap-40">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="fs-ui-14 text-white/70 transition-colors hover:text-brand lg:fs-ui-16"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="fs-ui-13 text-white/60 lg:fs-ui-14">© 2026 NITRO. All rights reserved.</p>
      </div>

      {/* Giant outlined wordmark, echoing the hero; its lower part fades out */}
      <p
        aria-hidden
        className="text-outline-brand reveal page-container -mb-[0.12em] [mask-image:linear-gradient(to_bottom,black_40%,transparent)] text-center font-display fs-112 leading-[0.85] tracking-[-0.03em] whitespace-nowrap select-none lg:fs-540"
      >
        Nitro
      </p>
    </footer>
  );
}
