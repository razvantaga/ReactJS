import Heading from "./common/Heading"

export default function StepZero({ brands, value, onChange, error }) {
    return (
        <section>
            <Heading title="Alege marca preferată." subtitle="Selectează marca pentru a descoperi modelele disponibile." />

            <div className="grid gap-4 md:grid-cols-3">
                {brands.map((brand) => {
                    const isSelected = value === brand.id

                    return (
                        <button
                            type="button"
                            key={brand.id}
                            onClick={() => onChange(brand.id)}
                            className={`relative flex min-h-56 flex-col items-center justify-center gap-5 rounded-2xl border-2 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${isSelected ? "border-emerald-500 ring-2 ring-emerald-200" : "border-transparent hover:border-emerald-400"}`}
                        >
                            <span className="flex h-28 w-full items-center justify-center">
                                <img src={brand.image} alt={`${brand.name} logo`} className="max-h-full max-w-full object-contain" />
                            </span>
                            <span className="text-lg font-black text-slate-950">{brand.name}</span>
                            {isSelected && (
                                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                                    ✓
                                </span>
                            )}
                        </button>
                    )
                })}
            </div>

            {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
        </section>
    )
}
