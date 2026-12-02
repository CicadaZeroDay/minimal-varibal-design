import { ArrowUpRight } from 'lucide-react';
import { industries, industryPath } from '../src/industries';

export default function IndustryLinks({ exclude }: { exclude?: string }) {
  return (
    <ul className="nmc-industry-grid">
      {industries.filter(({ slug }) => slug !== exclude).map(({ slug, name }) => (
        <li key={slug}>
          <a href={industryPath(slug)}>{name} <ArrowUpRight aria-hidden="true" size={18} /></a>
        </li>
      ))}
    </ul>
  );
}
