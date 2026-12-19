import { Binary, Braces, Database, Globe, Regex, Shield, Terminal, Wand2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryId } from '../../data/tool-meta';

const icons: Record<CategoryId, LucideIcon> = {
  json: Braces,
  encoding: Binary,
  generators: Wand2,
  regex: Regex,
  database: Database,
  linux: Terminal,
  security: Shield,
  web: Globe,
};

export function CategoryIcon({
  category,
  size = 18,
  className,
}: {
  category: CategoryId;
  size?: number;
  className?: string;
}) {
  const Icon = icons[category] ?? Braces;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
