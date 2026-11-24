import { useState } from "react";
import Heading from "./common/Heading";
import Info from "./common/Info";

export default function StepSix({ extras, value, onChange }) {
    const categories = [...new Set(extras.map((extra) => extra.category).filter(Boolean))];
    const [activeCategory, setActiveCategory] = useState("all");
    const selectedCategory = categories.includes(activeCategory) ? activeCategory : "all";
    const filteredExtras = selectedCategory === "all" ? extras : extras.filter((extra) => extra.category === selectedCategory);

    return (
        <section>
            <Heading title="Adaugă ultimele detalii." subtitle="Completează experiența cu tehnologia și confortul de care ai nevoie." />

            <div className="grid gap-6 lg:grid-cols-[1fr_30rem]">
                <div>
                    <label className="mb-4 flex flex-col gap-2 text-sm font-bold text-slate-700">
                        Filtrează după categorie
                        <select value={selectedCategory} onChange={(event) => setActiveCategory(event.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 sm:max-w-xs"
                        >
                            <option value="all">Toate categoriile</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>{category}</option>
                            ))}
                        </select>
                    </label>
                    <div className="flex flex-col gap-4">
                        {filteredExtras.map((extraOptions, index) => {
                            const { id, name, description, price, category } = extraOptions
                            const isSelected = value === name;

                            return (
                                <button type="button" key={id} onClick={() => onChange(name)}
                                    className={`relative flex items-center gap-5 rounded-2xl border-2 border-transparent bg-white p-3 text-left shadow-sm transition hover:border-emerald-400 ${isSelected ? "border-emerald-500 ring-2 ring-emerald-200" : "border-transparent hover:border-emerald-400"} `} >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg font-black text-emerald-700">{index + 1}</span>
                                    <span className="min-w-0 flex-1">
                                        <span className="flex flex-col items-start gap-2">
                                            <h3 className="font-black text-slate-950">{name}</h3>
                                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">{category}</span>
                                        </span>
                                    </span>
                                    {isSelected && (
                                        <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white"> ✓ </span>
                                    )}
                                    <span className="text-sm font-black text-emerald-600">${price}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div>
                    {value && <Info name={value} description={extras.find((extra) => extra.name === value)?.description} />}
                </div>
            </div>
        </section>
    )
}
