import { useEffect, useState } from 'react'
import Filter from './components/Filter';

function App() {
  const [photos, setPhotos] = useState([]);
  const [albumsID, setAlbumsID] = useState([]);
  const [filterValue, setFilterValue] = useState(0);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/photos");
        if (!res.ok) {
          throw new Error("Failed to fetch photos");
        }
        const data = await res.json();

        let photosData = [];
        let albumIDs = [];

        albumIDs = [...new Set(data.map(photo => photo.albumId))].slice(0, 10);
        if (filterValue === '' || filterValue === 0) {
          photosData = albumIDs.map(album => data.filter(photo => photo.albumId === album).slice(0, 3));
        } else {
          photosData = [data.filter(photo => photo.albumId === filterValue).slice(0, 10)];
        }

        photosData.forEach(itm => {
          itm.forEach(photo => {
            photo.thumbnailUrl = photo.thumbnailUrl.replace(`${photo.thumbnailUrl}`, "https://placehold.co/400");
          })
        })

        setAlbumsID(albumIDs);
        setPhotos(photosData);

      } catch (error) {
        console.error(error);
      }
    };

    fetchPhotos();
  }, [filterValue]);

  return (
    <div className="bg-gray-900 py-20 min-h-screen ">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-2xl pb-12">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">My Album</h2>
          <p className="mt-2 text-lg/8 text-gray-300">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nulla, beatae?</p>
        </div>

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 py-10">
          <Filter filterValue={setFilterValue} albumsID={albumsID} />
        </div>

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 pt-10  sm:pt-16 lg:mx-0 lg:max-w-none md:grid-cols-2 lg:grid-cols-3 text-center">
          {photos.map(photo =>
            photo.map(itm => (
              <article key={itm.id} className="max-w-sm overflow-hidden rounded-2xl bg-gray-900 shadow-lg border border-gray-800 flex flex-col group" >
                <div className="relative overflow-hidden h-52 w-full">
                  <img src={itm.thumbnailUrl} alt={itm.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <h1 className="text-xl font-bold text-white transition-colors group-hover:text-amber-400 p-3"> {itm.albumId} - {itm.id}:  {itm.title} </h1>
              </article>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default App
