import Heading from "./common/Heading"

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

export default function Sumar({ configuration, selectedCar, currentPrice }) {
    return (
        <section>
            <Heading title="Configurația ta este gata." subtitle="Verifică detaliile înainte să soliciți oferta personalizată." />

            <div className="grid gap-6 lg:grid-cols-[1fr_16rem] items-start">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-black text-slate-950">Detalii configurație</h3>
                    <dl className="mt-5 divide-y divide-slate-100">
                        {Object.entries(configuration).map(([key, value]) =>
                            <div key={key} className="flex justify-between gap-5 py-4 text-sm">
                                <dt className="text-slate-500">{labels[key]}</dt>
                                <dd className="text-right font-bold text-slate-900">{(key === "model" ? selectedCar?.name : value) || "Neales"}</dd>
                            </div>
                        )}
                    </dl>
                </div>
                <div className="rounded-2xl bg-emerald-400 p-6 text-slate-950">
                    <p className="text-sm font-bold">Preț total estimat</p>
                    <p className="mt-3 text-4xl font-black">${currentPrice}</p>
                    <p className="mt-3 text-sm leading-5 text-slate-800">Prețul final poate varia în funcție de disponibilitate și taxe.</p>
                    <button type="button" className="mt-8 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:bg-slate-800">Solicită oferta</button>
                </div>
            </div>
        </section>
    )
}
