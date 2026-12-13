export function PortfolioContact({ className }: { className: string }) {
  return (
    <nav className={className} aria-label="Contact Carl Shi">
      <a href="mailto:carlshi617@gmail.com">carlshi617@gmail.com <span aria-hidden="true">↗</span></a>
      <a href="/carl-shi-resume.pdf" target="_blank" rel="noopener noreferrer">Résumé (PDF) <span aria-hidden="true">↗</span></a>
      <a href="https://www.linkedin.com/in/carl-shi-0a3843254" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
    </nav>
  );
}
