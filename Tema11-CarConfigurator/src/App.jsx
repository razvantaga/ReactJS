import { useState } from "react"
import Sidebar from "./components/common/Sidebar"
import StepZero from "./components/StepZero"
import StepOne from "./components/StepOne"
import StepTwo from "./components/StepTwo"
import StepThree from "./components/StepThree"
import StepFour from "./components/StepFour"
import StepFive from "./components/StepFive"
import StepSix from "./components/StepSix"
import Sumar from "./components/Sumar"
import { brands, cars } from "./lib/carCatalog"


const steps = ["Marcă", "Model", "Pachet", "Motor", "Exterior", "Interior", "Extra", "Rezumat"]

function App() {
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
    6: null,
  })
  const [configuration, setConfiguration] = useState({
    brand: null,
    model: null,
    package: null,
    motor: null,
    exteriorColour: null,
    wheels: null,
    interior: null,
    extra: null,
  });

  const selectedCar = cars.find((car) => car.id === configuration.model)

  const currentPrice = selectedCar
    ? Object.entries({
      packages: configuration.package,
      engines: configuration.motor,
      colors: configuration.exteriorColour,
      wheels: configuration.wheels,
      interiors: configuration.interior,
      extras: configuration.extra,
    }).reduce((total, [collection, selection]) => {
      const option = selectedCar[collection].find(
        (item) => item.name === selection,
      )
      return total + (option?.price ?? 0)
    }, selectedCar.price)
    : 0

  const updateConfiguration = (field, value) => {
    setConfiguration((prev) => {
      if (field === "brand" && prev.brand !== value) {
        return {
          brand: value,
          model: null,
          package: null,
          motor: null,
          exteriorColour: null,
          wheels: null,
          interior: null,
          extra: null,
        }
      }

      return {
        ...prev,
        [field]: value,
      }
    })

    const errorStep = {
      brand: 0,
      model: 1,
      package: 2,
      motor: 3,
      exteriorColour: 4,
      wheels: 4,
      interior: 5,
      extra: 6,
    }[field]

    setErrors((prev) => ({
      ...prev,
      [errorStep]: null,
    }))
  }

  const validateStep = () => {
    let error = null

    switch (step) {
      case 0:
        if (!configuration.brand) {
          error = "Te rugăm să alegi o marcă."
        }
        break

      case 1:
        if (!configuration.model) {
          error = "Te rugăm să alegi un model."
        }
        break

      case 2:
        if (!configuration.package) {
          error = "Te rugăm să alegi un pachet."
        }
        break

      case 3:
        if (!configuration.motor) {
          error = "Te rugăm să alegi un motor."
        }
        break

      case 4:
        if (!configuration.exteriorColour) {
          error = "Te rugăm să alegi o culoare."
        } else if (!configuration.wheels) {
          error = "Te rugăm să alegi un tip de jante."
        }
        break

      case 5:
        if (!configuration.interior) {
          error = "Te rugăm să alegi o configurație pentru interior."
        }
        break

      case 6:
        break

      default:
        break
    }

    if (error) {
      setErrors((prev) => ({
        ...prev,
        [step]: error,
      }))

      return false
    }

    return true
  }

  const nextStep = () => {
    if (!validateStep()) {
      return
    }

    setStep((prev) => Math.min(steps.length - 1, prev + 1))
  }

  const stepContent = [
    <StepZero key="brand" brands={brands} value={configuration.brand} onChange={(value) => updateConfiguration("brand", value)} error={errors[0]} />,
    <StepOne key="model" cars={cars.filter((car) => car.brand === configuration.brand)} value={configuration.model} onChange={(value) => updateConfiguration("model", value)} error={errors[1]} />,
    <StepTwo key="package" packages={selectedCar?.packages ?? []} value={configuration.package} onChange={(value) => updateConfiguration("package", value)} error={errors[2]} />,
    <StepThree key="motor" engines={selectedCar?.engines ?? []} value={configuration.motor} onChange={(value) => updateConfiguration("motor", value)} error={errors[3]} />,
    <StepFour
      key="exterior"
      colors={selectedCar?.colors ?? []}
      wheels={selectedCar?.wheels ?? []}
      selectedColor={configuration.exteriorColour}
      selectedWheels={configuration.wheels}
      onColorChange={(value) =>
        updateConfiguration("exteriorColour", value)
      }
      onWheelsChange={(value) =>
        updateConfiguration("wheels", value)
      }
      error={errors[4]}
    />,
    <StepFive key="interior" interiors={selectedCar?.interiors ?? []} value={configuration.interior} onChange={(value) => updateConfiguration("interior", value)} error={errors[5]} />,
    <StepSix key="extra" extras={selectedCar?.extras ?? []} value={configuration.extra} onChange={(value) => updateConfiguration("extra", value)} />,
    <Sumar key="summary" configuration={configuration} selectedCar={selectedCar} currentPrice={currentPrice} />
  ]

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-600">Atelier Auto</p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Configurează mașina ta</h1>
          </div>
          <span className="hidden rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 sm:inline-flex">Pasul {step + 1} din {steps.length}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:px-8 lg:py-10">
        <aside className="order-2 lg:order-1"><Sidebar configuration={configuration} currentPrice={currentPrice} selectedCar={selectedCar} /></aside>
        <section className="order-1 min-w-0 lg:order-2">
          <nav aria-label="Progres configurator" className="mb-6 overflow-x-auto pb-1">
            <ol className="flex min-w-max items-center gap-2">
              {steps.map((label, index) => (
                <li key={label} className="flex items-center gap-2">
                  <button type="button" onClick={() => index <= step && setStep(index)} className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold transition ${index === step ? "bg-slate-950 text-white" : index < step ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-white text-slate-400"}`}>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">{index + 1}</span>{label}
                  </button>
                  {index < steps.length - 1 && <span className="text-slate-300">/</span>}
                </li>
              ))}
            </ol>
          </nav>
          <form onSubmit={(event) => event.preventDefault()}>
            {stepContent[step]}
          </form>
          <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
            <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="rounded-xl px-5 py-3 text-sm font-bold text-slate-500 transition hover:bg-white hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40">Înapoi</button>
            <button type="button" onClick={nextStep}
              className={`${step === steps.length - 1 ? "hidden" : "block"} rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40`}>{step === steps.length - 2 ? "Vezi rezumatul" : "Continuă"}</button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
