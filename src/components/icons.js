/**
 * Named imports keep lucide-react tree-shakeable — only these icons
 * end up in the bundle. Data files reference icons by these keys.
 */
import {
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  Check,
  ChevronDown,
  FileText,
  FlaskConical,
  GitBranch,
  HardHat,
  Layers,
  ListChecks,
  Mail,
  MessageCircle,
  Search,
  Send,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from 'lucide-react';

export const icons = {
  arrowRight: ArrowRight,
  barChart3: BarChart3,
  bot: Bot,
  building2: Building2,
  check: Check,
  chevronDown: ChevronDown,
  fileText: FileText,
  flaskConical: FlaskConical,
  gitBranch: GitBranch,
  hardHat: HardHat,
  layers: Layers,
  listChecks: ListChecks,
  mail: Mail,
  messageCircle: MessageCircle,
  search: Search,
  send: Send,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  x: X,
  zap: Zap,
};

/** Resolve an icon key from a data file. Falls back to a neutral glyph. */
export function getIcon(key) {
  return icons[key] ?? Layers;
}
