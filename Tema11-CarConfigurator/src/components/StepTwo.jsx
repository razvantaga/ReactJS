// const packages = [
//     ["Advanced", "Echipare echilibrată pentru fiecare zi", "$4,200"],
//     ["S line", "Design sportiv și tehnologie avansată", "$6,500"],
//     ["Black Edition", "Caracter premium, fără compromisuri", "$8,900"],
// ]

import Heading from "./common/Heading"

export default function StepTwo({ packages, value, onChange, error }) {
    return (
        <section>
            <Heading title="Alege nivelul de echipare." subtitle="Fiecare pachet aduce un caracter diferit. Poți ajusta opțiunile în pașii următori." />

            <div className="grid gap-4 md:grid-cols-3">
                {packages.map((packageOption, index) => {
                    const { id, name, price } = packageOption
                    const isSelected = value === name

                    return (

                        <button type="button" key={id} onClick={() => onChange(name)}
                            className={`relative rounded-2xl border-2 p-6 text-left transition hover:-translate-y-1 hover:shadow-xl bg-white border-transparent hover:border-emerald-400 ${isSelected ? "border-emerald-500 ring-2 ring-emerald-200" : "border-transparent hover:border-emerald-400"}`}>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-emerald-600">0{index + 1}</span>
                                {isSelected && (
                                    <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                                        ✓
                                    </span>
                                )}
                            </div>
                            <h3 className="mt-10 text-xl font-black text-slate-950">{name}</h3>
                            <h4 className="text-md font-black text-slate-500 mt-2">Caracterisitici:</h4>
                            <ul>
                                <li className=" text-sm leading-6 text-slate-500">- Lorem ipsum dolor sit amet.</li>
                                <li className=" text-sm leading-6 text-slate-500">- Lorem ipsum dolor sit amet.</li>
                                <li className=" text-sm leading-6 text-slate-500">- Lorem ipsum dolor sit amet.</li>
                                <li className=" text-sm leading-6 text-slate-500">- Lorem ipsum dolor sit amet.</li>
                            </ul>
                            <p className="mt-6 text-sm font-bold text-slate-700">+ ${price}</p>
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
