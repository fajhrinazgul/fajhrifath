
export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} AEROXEE. Dibuat dengan semangat
          pemrograman dan translasi game.
        </p>
        <p>Built with Next.js &amp; shadcn/ui.</p>
      </div>
    </footer>
  );
}
