import { FaFacebookF, FaYoutube } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="program-wrapper">
                    <div className="program">
                        <ul>
                            <li>
                                <span>Program cu publicul</span>
                                <span>L - V: 08:00 - 18:00</span>
                            </li>
                            <li>
                                <span>Agentie rambursari</span>
                                <span>L - V: 08:00 - 18:00</span>
                            </li>
                            <li>
                                <span>Rambursari tickete</span>
                                <span>L - V: 08:00 - 18:00</span>
                            </li>
                        </ul>
                        <p className="disclaimer">*cu excepția zilelor libere legale</p>
                        <ul>
                            <li>
                                <span>Clienti</span>
                                <span><a href="tel:0213013315">021 301 33 15</a></span>
                            </li>
                            <li>
                                <span>Parteneri afiliati</span>
                                <span><a href="tel:0213013315">021 301 33 15</a></span>
                            </li>
                            <li>
                                <span>Utilizatori card</span>
                                <span><a href="tel:0213013366">021 301 33 66</a></span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row">
                    <a href="index.html" className="footer-logo">
                        <img src="../public/images/edenred-white.svg" alt="logo" width="121" height="74" />
                    </a>
                    <div className="footer-content">
                        <div className="col-lg-7">
                            <div className="links">
                                <ul>
                                    <li><a href="#">Persoane fizice</a></li>
                                    <li><a href="#">Companii</a></li>
                                    <li><a href="#">Comercianti parteneri</a></li>
                                    <li><a href="#">Produse si servicii</a></li>
                                </ul>
                                <ul>
                                    <li><a href="#">Edenred in romania</a></li>
                                    <li><a href="#">Edenred in presa</a></li>
                                    <li><a href="#">Responsabilitate sociala</a></li>
                                    <li><a href="#">Testimoniale clienti</a></li>
                                </ul>
                                <ul>
                                    <li><a href="#">Contact</a></li>
                                    <li><a href="#">Termeni si conditii</a></li>
                                    <li><a href="#">Cookie policy</a></li>
                                    <li><a href="#">ANPC</a></li>
                                </ul>
                                <ul>
                                    <li><a href="#">Despre noi</a></li>
                                    <li><a href="#">Cariere</a></li>
                                    <li><a href="#">Promotii</a></li>
                                    <li><a href="#">Campanii</a></li>
                                </ul>
                            </div>
                            <div className="bottom-content">
                                <a href="#">Cod etic</a>
                                <a href="#">Politica preventie spalare bani</a>
                                <ul className="social">
                                    <li><a href="#"> <FaFacebookF size="2em" /></a></li>
                                    <li><a href="#"> <FaYoutube size="2em" /></a></li>
                                </ul>
                                <p>© 2017 Edenred.ro. All rights reserved. </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}