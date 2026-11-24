export default function Dropdown() {
    return (
        <div className="dropdown-content ">
            <ul className="dropdown-tabs">
                <li role="presentation" className="active">
                    <a href="#c_ceCauti" aria-controls="c_ceCauti" role="tab" data-toggle="tab">
                        Ce cauti ?
                    </a>
                </li>
                <li role="presentation">
                    <a href="#c_ceVreiSaFaci" aria-controls="c_ceVreiSaFaci" role="tab"
                        data-toggle="tab">
                        Ce vrei sa faci ?
                    </a>
                </li>
            </ul>
            <div className="dropdown-tab tab-content">
                <div className="tab-pane fade in active" id="c_ceCauti">
                    <div className="links-content">
                        <div className="left">
                            <ul>
                                <li>
                                    <a href="#" className="sub-link">
                                        Aici link-uri pentru COMPANII - Tab 1
                                    </a>
                                    <ul className="level-3">
                                        <li><a href="#">Level 3 link 1</a></li>
                                        <li><a href="#">Level 3 link 2</a></li>
                                        <li><a href="#">Level 3 link 3</a></li>
                                    </ul>
                                </li>
                                <li>
                                    <a href="#" className="sub-link">
                                        Beneficii extra-salariale
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="sub-link">
                                        Cine poate acorda tichete preplatite
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="sub-link">
                                        Avantaje pentru companii
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="right">
                            <ul>
                                <li>
                                    <a href="#" className="sub-link">
                                        Factura electronica
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="sub-link">
                                        Stadiul livrarii prin SMS Alert+
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="sub-link">
                                        Penalizare carduri
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="form-content hidden">
                        <div className="avatar">


                            <img src="../images/white-user-icon.svg" alt="avatar" width="110"
                                height="110" />
                        </div>
                        <ul>
                            <li>
                                <a href="#" className="bt bt-block bt-light-blue">MyEDENRED</a>
                            </li>
                            <li>
                                <a href="#" className="bt bt-block bt-light">Devino partener</a>
                            </li>
                            <li>
                                <a href="#" className="bt bt-block bt-light">Devino client</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="tab-pane fade" id="c_ceVreiSaFaci">
                    <div className="links-content">
                        <div className="left">
                            <ul>
                                <li><a href="#" className="sub-link">Aici link-uri pentru COMPANII - Tab
                                    2</a></li>
                                <li><a href="#" className="sub-link">Beneficii extra-salariale</a></li>
                                <li><a href="#" className="sub-link">Cine poate acorda tichete
                                    preplatite</a>
                                </li>
                                <li><a href="#" className="sub-link">Avantaje pentru companii</a></li>
                            </ul>
                        </div>
                        <div className="right">
                            <ul>
                                <li><a href="#" className="sub-link">Factura electronica</a></li>
                                <li><a href="#" className="sub-link">Stadiul livrarii prin SMS Alert+</a>
                                </li>
                                <li><a href="#" className="sub-link">Penalizare carduri</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}