const labels = {
    brand: "Marcă",
    model: "Model",
    package: "Pachet",
    motor: "Motor",
    exteriorColour: "Culoare",
    wheels: "Jante",
    interior: "Interior",
    extra: "Opțiuni",
}

export default function Sidebar({ configuration, currentPrice, selectedCar }) {

    return (
        <div className="rounded-2xl bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/10">
            <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Configurația ta</p>
            </div>
            <div className="space-y-4">
                {Object.entries(configuration).map(([key, value]) => {
                    const displayValue = key === "model"
                        ? selectedCar?.name || ""
                        : key === "brand"
                            ? value === "Mercedes" ? "Mercedes-Benz" : value || ""
                        : Array.isArray(value)
                            ? value.length > 0 ? value.join(", ") : ""
                            : value || ""

                    return (
                        <div key={key} className="border-b border-white/10 pb-3 last:border-0"><p className="text-xs font-semibold text-slate-400">
                            {labels[key]}</p><p className="mt-1 text-sm font-bold text-slate-100">{displayValue}</p>
                        </div>
                    )
                })}
            </div>
            <div className="mt-5 border-t border-white/15 pt-5">
                <div className="flex items-end justify-between">
                    <span className="text-sm font-semibold text-slate-400">Total estimat</span>
                    <span className="text-2xl font-black text-emerald-400">${currentPrice}</span>
                </div>
            </div>
        </div>
    )
}