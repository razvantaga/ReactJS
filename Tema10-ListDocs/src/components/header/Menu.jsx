import { useState } from "react";
import Dropdown from "./Dropdown";
import Search from "./Search";

export default function Menu() {
    const [activeMenu, setActiveMenu] = useState(null);

    return (
        <nav className={`menu ${activeMenu !== null ? "is-active" : ""}`}>
            <div className="container">
                <div className="menu-header">
                    <div className="row">
                        <div className="logo-content">
                            <div className="logo">
                                <img src="../public/images/edenred.svg" alt="logo" width="121" height="74" />
                                <img src="../public/images/edenred-white.svg" alt="logo" width="121" height="74" />
                            </div>
                        </div>

                        <Search />
                    </div>

                </div>
                <div className="menu-content">
                    <ul>
                        <li className={`hover-state has-dropdown ${activeMenu === "companii" ? "expand" : ""}`}>
                            <a href="#" className="link" onClick={() => setActiveMenu(activeMenu === "companii" ? null : "companii")}>Companii</a>
                        </li>

                        <li className={`hover-state has-dropdown ${activeMenu === "comercianti" ? "expand" : ""}`}>
                            <a href="#" className="link" onClick={() => setActiveMenu(activeMenu === "comercianti" ? null : "comercianti")}>Comercianți parteneri</a>
                        </li>

                        <li className={`hover-state has-dropdown ${activeMenu === "utilizatori" ? "expand" : ""}`}>
                            <a href="#" className="link" onClick={() => setActiveMenu(activeMenu === "utilizatori" ? null : "utilizatori")}>Utilizatori carduri</a>
                        </li>

                        <li className={`hover-state has-dropdown ${activeMenu === "solutii" ? "expand" : ""}`}>
                            <a href="#" className="link" onClick={() => setActiveMenu(activeMenu === "solutii" ? null : "solutii")}>Soluțiile Edenred</a>
                        </li>

                        <li className="hover-state custom-margin">
                            <a href="#" className="link">Contact</a>
                        </li>
                        <li className="language">
                            <div className="dropdown language-dropdown">
                                <button type="button" className="dropdown-toggle" id="languageDropdown" data-toggle="dropdown">
                                    RO
                                </button>
                                <ul className="dropdown-menu" aria-labelledby="languageDropdown">
                                    <li className="active"><a href="#">RO</a></li>
                                    <li><a href="#">EN</a></li>
                                    <li><a href="#">HU</a></li>
                                </ul>
                            </div>
                        </li>

                        <li className="offer-actions">
                            <ul>
                                <li><a href="#" className="bt bt-block bt-light-blue">MyEDENRED</a></li>
                                <li><a href="#" className="bt bt-block bt-light">Devino partener</a></li>
                                <li><a href="#" className="bt bt-block bt-light">Devino client</a></li>
                            </ul>
                        </li>

                        <li className={`hover-state has-dropdown second-menu ${activeMenu === "menu" ? "expand" : ""}`}>
                            <button onClick={() => setActiveMenu(activeMenu === "menu" ? null : "menu")} >
                                <span className="hamburger-inner"></span>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="sub-menu" id="testTabs">
                <div className="container">
                    {activeMenu !== null && activeMenu !== "menu" && <Dropdown activeMenu={activeMenu} />}
                    {activeMenu === "menu" && <div className="dropdown-content">
                        <ul className="second-menu-links">
                            <li><a href="#">Despre noi</a></li>
                            <li><a href="#">Retea parteneri</a></li>
                            <li><a href="#">Promotii</a></li>
                            <li><a href="#">Campanii</a></li>
                            <li><a href="#">Cariere</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>}
                </div>
            </div>
        </nav>
    )
}