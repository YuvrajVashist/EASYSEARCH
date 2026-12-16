import { ArrowRight } from "lucide-react";
import { categories } from "../data/mockData";

export default function CategoriesPage({ onSelect }) {
    return <section className="inner-page"><div className="eyebrow">BROWSE BY CATEGORY</div><h1 className="page-title">Find your next favourite.</h1><p className="page-subtitle">Explore products across popular shopping categories.</p><div className="category-grid expanded">{categories.map(({ name, icon: Icon }, i) => <button className="category-tile" key={name} onClick={() => onSelect(name)}><span className={`category-icon cat-${i}`}><Icon /></span><b>{name}</b><ArrowRight /></button>)}</div></section>
}