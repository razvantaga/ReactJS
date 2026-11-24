import Heading from "./common/Heading"
import Info from "./common/Info"

const motors = [
    ["2.0 TFSI", "204 CP · Benzină · S tronic", "$0"],
    ["2.0 TFSI quattro", "265 CP · Benzină · Tracțiune integrală", "+ $3,800"],
    ["2.0 TDI", "204 CP · Diesel · S tronic", "+ $2,100"]
]

export default function StepThree({ engines, value, onChange, error }) {
    return (
        <section>
            <Heading title="Alege ritmul tău." subtitle="Putere liniară, răspuns rapid și eficiență pentru fiecare drum." />

            <div className="grid gap-6 lg:grid-cols-[1fr_30rem]">
                <div className="flex flex-col gap-4">
                    {engines.map((engineesOption, index) => {
                        const { id, name, description, price } = engineesOption
                        const isSelected = value === name
                        return (
                            <button type="button" key={id} onClick={() => onChange(name)}
                                className={`w-full relative flex flex-col gap-5 rounded-2xl border-2 bg-white p-6 text-left transition hover:border-emerald-400 sm:flex-row sm:items-center sm:justify-between bg-white border-transparent hover:border-emerald-400 ${isSelected ? "border-emerald-500 ring-2 ring-emerald-200" : "border-transparent hover:border-emerald-400"} `}>
                                <div className="flex items-center gap-5">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-lg font-black text-emerald-400">{index === 0 ? "I" : index === 1 ? "Q" : "D"}</span>
                                    {isSelected && (
                                        <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                                            ✓
                                        </span>
                                    )}
                                    <div>
                                        <h3 className="text-lg font-black text-slate-950">{name}</h3>
                                    </div>
                                </div>
                                <span className="text-sm font-black text-emerald-600">${price}</span>
                            </button>
                        )
                    }
                    )}
                </div>

                <div>
                    {value && <Info name={value} description={engines.find((engine) => engine.name === value)?.description} />}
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
