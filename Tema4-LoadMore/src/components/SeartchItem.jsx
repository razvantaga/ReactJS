import { useState } from "react";

export default function SearchItem({ fetchData }) {
    const [searchValue, setSearchValue] = useState();
    const searchHandle = () => {
        fetchData(searchValue);
    }

    return (
        <form className="max-w-md w-full">
            <label htmlFor="search" className="block mb-2.5 text-sm font-medium text-heading sr-only ">Search</label>
            <div className="relative">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                    <svg className="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                </div>
                <input type="search" id="search" className="block w-full p-3 ps-9 bg-gray-700  text-white text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-white rounded-2xl" placeholder="Search" required onChange={(e) => setSearchValue(e.target.value)} />
                <button type="button" className="absolute inset-e-1.5 bottom-1.5 text-white bg-gray-800 hover:bg-gray-900 box-border border border-transparent shadow-xs font-medium leading-5 rounded-2xl text-xs px-3 py-1.5 focus:outline-none"
                    onClick={searchHandle}>
                    Search
                </button>
            </div>
        </form>
    );
}