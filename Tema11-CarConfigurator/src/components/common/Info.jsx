export default function Info({ name, description }) {
    return (
        <div className="min-h-72 rounded-2xl bg-slate-900 p-6 text-white shadow-xl">
            <div className="flex h-full flex-col justify-between">
                <div>
                    <h3 className="mb-4 text-xl font-black">{name}</h3>
                    <p className="text-sm leading-6 text-slate-300">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    )
}