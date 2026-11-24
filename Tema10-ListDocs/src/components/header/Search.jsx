import { useState } from "react";

export default function Search() {
    const [openSearchBar, setOpenSearchBar] = useState(false);

    return (
        <div className="actions-content">
            <ul className="actions">
                <li className="search">
                    <div className="imgs" onClick={() => setOpenSearchBar(!openSearchBar)}>
                        <img src="../images/search-blue.png" alt="search" width="25" height="26" />
                        <img src="../images/search-grey.png" alt="search" width="25" height="26" />
                    </div>

                    {openSearchBar &&
                        <div className="search-content">
                            <div className="icon">
                                <img src="../images/search-blue.png" alt="search" width="25" height="26" />
                            </div>
                            <form>
                                <input type="search" id="search" name="search" title="Caută..."
                                    placeholder="Caută..." />
                            </form>
                            <div className="close-search" onClick={() => setOpenSearchBar(!openSearchBar)}>
                                <span></span>
                            </div>
                            <div className="search-scroll-wrapper">
                                <div className="search-results-wrapper">
                                    <div className="search-show-more">
                                        <a href="#" className="bt bt-light-blue ">
                                            Afișează mai multe rezultate
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>
                    }

                </li>
                <li className="toggle-menu">
                    <button>
                        <span className="hamburger-inner"></span>
                    </button>
                </li>
            </ul>
        </div>
    );
}