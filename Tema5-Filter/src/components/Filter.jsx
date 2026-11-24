export default function Filter({ filterValue, albumsID }) {

    return (
        <div className="flex :flex-row gap-2 flex-wrap justify-center ">
            <button className="rounded-xl bg-sky-500/50 py-2 px-4 text-center text-sm font-semibold focus:outline-none text-white hover:bg-sky-400 cursor-pointer" onClick={() => filterValue(0)} value={0}>All</button>

            {albumsID.map((album) => (
                <button key={album} className="rounded-xl bg-sky-500/50 py-2 px-4 text-center text-sm font-semibold focus:outline-none text-white hover:bg-sky-400 cursor-pointer" onClick={() => filterValue(album)} value={album}>Album {album}</button>
            ))}
        </div>
    );
}