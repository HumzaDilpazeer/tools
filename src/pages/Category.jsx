import { useParams } from 'react-router-dom';
import ToolCard from '../components/common/ToolCard';
import { TOOLS, TOOL_CATEGORIES } from '../constants/constants';
import { slugify } from '../utils/helpers';
export default function Category() { const { categorySlug } = useParams(); const category = TOOL_CATEGORIES.find((item) => slugify(item) === categorySlug); const tools = TOOLS.filter((tool) => tool.category === category); return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><h1 className="text-4xl font-black text-slate-950">{category || 'Category'} tools</h1><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{tools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div></section>; }
