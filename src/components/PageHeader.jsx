import { ChevronRight } from 'lucide-react';

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  breadcrumbLabel,
  onNavigate,
}) {
  return (
    <section className="page-hero">
      <img
        src={backgroundImage}
        alt=""
        className="page-hero__bg"
        aria-hidden="true"
        fetchPriority="high"
      />
      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="container page-hero__content animate-fade-up">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            Home
          </a>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{breadcrumbLabel}</span>
        </nav>

        <span className="page-hero__eyebrow">{eyebrow}</span>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
