import Heading from "./common/Heading"

export default function StepOne({ cars, value, onChange, error }) {
    return (
        <section>
            <Heading title="Alege modelul potrivit." subtitle="Descoperă gama noastră și începe cu mașina care se potrivește stilului tău." />

            <div className="grid gap-4 md:grid-cols-3">
                {cars.map((car) => {

                    const isSelected = value === car.id
                    return (

                        <button type="button" key={car.name} onClick={() => onChange(car.id)}
                            className={`group overflow-hidden rounded-2xl border-2 border-transparent bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl ${isSelected ? "border-emerald-500 ring-2 ring-emerald-200" : "border-transparent hover:border-emerald-400"} `}>
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img src={car.image} alt={car.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-700">{car.type}</span>
                                {isSelected && (
                                    <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                                        ✓
                                    </span>
                                )}
                            </div>
                            <div className="p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-lg font-black text-slate-950">{car.name}</h3>
                                    <span className="text-emerald-600">↗</span>
                                </div>
                                <p className="mt-3 text-sm font-semibold text-slate-400">De la
                                    <span className="text-slate-700 ps-1">${car.price}</span>
                                </p>
                            </div>
                        </button>
                    )
                }
                )}
            </div>

            {error && (
                <p className="mt-4 text-sm font-semibold text-red-600">
                    {error}
                </p>
            )}
        </section>
    )
}