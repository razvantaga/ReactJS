export default function Heading({ title, subtitle }) {
    return (
        <div className="mb-8 max-w-2xl">
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{title}</h2>
            <p className="mt-4 text-lg leading-7 text-slate-500">{subtitle}</p>
        </div>
    )
}