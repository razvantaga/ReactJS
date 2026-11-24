import { useState } from "react";
import { FaPhone } from "react-icons/fa";
export default function TopNavbar() {
    const [myEdenredDropdownOpen, setMyEdenredDropdownOpen] = useState(false);

    return (
        <>
            <div className="nav top-navbar">
                <div className="container">
                    <div className="top-navbar-list">
                        <div className="phone-desktop">

                            <p>
                                Vrei să devii client Edenred?
                                <span className="icon">
                                    <FaPhone aria-hidden="true" />
                                </span>
                                Sună la <a href="tel:0213013315">021 301 33 15</a>
                                sau
                                <span className="order">
                                    <a href="#">COMANDĂ ONLINE</a>
                                </span>
                            </p>

                        </div>
                        <div className="top-link"><a href="#">Devino partener</a></div>

                        <div className="custom-dropdown">
                            <a href="#" className="toggle-dropdown" onClick={() => setMyEdenredDropdownOpen(!myEdenredDropdownOpen)}>
                                <img src="../public/images/user-icon-blue.png" alt="user icon" width="25" height="26" />
                                <img src="../public/images/user-icon-grey.png" alt="user icon" width="25" height="26" />
                                <img src="../public/images/white-user-icon.svg" alt="user icon" className="svg" />
                                <span>MyEDENRED</span>
                                <i className="fa fa-angle-down"></i>
                            </a>
                            {myEdenredDropdownOpen && <div className="custom-dropdown-menu">
                                <div className="arrow"></div>
                                <p>Alege tipul de cont și mergi mai departe spre pagina de LOGIN</p>
                                <ul className="link-pages">
                                    <li><a href="#" className="bt bt-light-blue bt-block">Companii</a></li>
                                    <li><a href="#" className="bt bt-blue bt-block">Utilizatori carduri</a></li>
                                </ul>
                            </div>}
                        </div>
                    </div>
                </div>
            </div>

            <div class="phone-mobile">
                <div class="container">
                    <div class="top">
                        <p>Vrei să devii client Edenred?</p>
                    </div>
                    <div class="bottom">
                        <span class="icon"><i class="fa fa-phone"></i></span>
                        <p><span>Sună la<a href="tel:0213013315">021 301 33 15 </a></span>sau</p>
                        <span class="order"><a href="#">COMANDĂ ONLINE</a></span>
                    </div>
                </div>
            </div>
        </>
    )

}