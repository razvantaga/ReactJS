import { useState } from "react";
import Heading from "./common/Heading";
import Info from "./common/Info";

// const colours = [
//     ["Navarra Blue", "bg-blue-950", "$3,000"],
//     ["Mythos Black", "bg-slate-950", "$2,500"],
//     ["Glacier White", "bg-slate-100", "$1,500"],
//     ["Daytona Grey", "bg-slate-500", "$2,000"],
// ]

// const wheels = [
//     ['Jante aliaj 18"', '$2,000'],
//     ['Jante aliaj 19"', '$3,000'],
//     ['Jante Audi Sport 20"', '$4,000'],
// ]

export default function StepFour({
    colors,
    wheels,
    selectedColor,
    onColorChange,
    selectedWheels,
    onWheelsChange,
    error,
}) {

    const [color, setColor] = useState(null);
    const [colorPrice, setColorPrice] = useState(0);

    return (
        <section>
            <Heading title="Definește exteriorul." subtitle="Detaliile care transformă un model într-o mașină care îți aparține." />

            <div className="grid gap-4 lg:grid-cols-[1fr_18rem_18rem]">

                <div className="space-y-5 rounded-2xl bg-white p-5 shadow-sm">

                    {/* CULOARE */}
                    <div>
                        <h3 className="font-black text-slate-950">Culoare </h3>
                        <div className="mt-3 grid grid-cols-4 gap-2">
                            {colors.map((colorsOption) => {
                                const { id, name, bg, price } = colorsOption
                                const selected = selectedColor === name
                                return (
                                    <button type="button" key={id} title={name} onClick={() => { onColorChange(name); setColor(bg); setColorPrice(price); }}
                                        className={` h-9 rounded-full border-4 ${bg} ${selected ? "border-emerald-400 ring-2 ring-emerald-200" : "border-white ring-1 ring-slate-200 hover:border-emerald-400"}`}
                                    />
                                )
                            })}
                        </div>
                        <p className="mt-2 text-xs font-semibold text-slate-500">  {selectedColor + " - " + colorPrice || "Alege o culoare"} </p>
                    </div>

                    {/* JANTE */}
                    <div>
                        <h3 className="font-black text-slate-950"> Jante </h3>
                        <div className="mt-3 space-y-2">
                            {wheels.map((wheelsOption) => {
                                const { id, name, price } = wheelsOption
                                const selected = selectedWheels === name

                                return (
                                    <button type="button" key={id} onClick={() => onWheelsChange(name)}
                                        className={`w-full rounded-lg px-3 py-2 text-left text-sm font-bold transition ${selected ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"} `}
                                    >
                                        {name} -${price}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* EROARE */}
                    {error && (<p className="text-sm font-semibold text-red-600">  {error} </p>)}
                </div>

                {selectedColor && <Info name={selectedColor} description={colors.find((option) => option.name === selectedColor)?.description} />}

                {selectedWheels && <Info name={selectedWheels} description={wheels.find((option) => option.name === selectedWheels)?.description} />}
            </div>
        </section>
    )
}