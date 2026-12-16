import {technicals} from "../data/technicals";

type KnowledgeProps = {
  language: keyof typeof technicals;
};

export default function Knowledge({ language }: KnowledgeProps) {
  const { title, items } = technicals[language];

  return (
    <section id="knowledge" className="portfolio-section">
      <h2 className="section-title">{title}</h2>

      <ul className="knowledge-list">
        {items.map(({ title, description }) => (
          <li key={title} className="mt-3">
            <strong>{title}:</strong> {description}
          </li>
        ))}
      </ul>
    </section>
  );
}