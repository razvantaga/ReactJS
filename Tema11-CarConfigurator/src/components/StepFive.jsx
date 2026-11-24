import Heading from "./common/Heading"
import Info from "./common/Info"

export default function StepFive({ interiors, value, onChange, error }) {
    return (
        <section>
            <Heading title="Intră în confort." subtitle="Materiale atent alese pentru o experiență premium la fiecare călătorie." />

            <div className="grid gap-6 lg:grid-cols-[1fr_30rem]">

                <div className="flex flex-col gap-4">
                    {interiors.map((interiorOptions, index) => {
                        const { id, name, description, price } = interiorOptions
                        const isSelected = value === name

                        return (

                            <button type="button" key={id} onClick={() => onChange(name)}
                                className={`relative flex items-center gap-5 rounded-2xl border-2 bg-white p-5 text-left transition hover:border-emerald-400 bg-white border-transparent hover:border-emerald-400 ${isSelected ? "border-emerald-500 ring-2 ring-emerald-200" : "border-transparent hover:border-emerald-400"} `}>
                                <span className={`h-16 w-16 shrink-0 rounded-xl ${index === 0 ? "bg-amber-900" : index === 1 ? "bg-stone-500" : "bg-slate-400"}`} />
                                {isSelected && (
                                    <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white"> ✓  </span>
                                )}
                                <span className="min-w-0 flex-1">
                                    <h3 className="font-black text-slate-950">{name}</h3>
                                </span>
                                <span className="text-sm font-black text-emerald-600">${price}</span>
                            </button>
                        )
                    }
                    )}
                </div>

                <div>
                    {value && <Info name={value} description={interiors.find((interior) => interior.name === value)?.description} />}
                </div>
            </div>

            {error && (
                <p className="mt-4 text-sm font-semibold text-red-600">
                    {error}
                </p>
            )}
        </section>
    )
}
