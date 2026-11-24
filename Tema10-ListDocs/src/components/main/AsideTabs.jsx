
export default function AsideTabs({ tabActive, setTabActive, innerTabActive, setInnerTabActive }) {

    const toggleTab = (tab) => {
        setTabActive((currentTab) => currentTab === tab ? null : tab);
    };

    const toggleInnerTab = (tab, parentTab) => {
        setTabActive(parentTab);
        setInnerTabActive((currentTab) => currentTab === tab ? null : tab);
    };

    return (
        <aside className="documents__sidebar">
            <h4>Categorii</h4>
            <div className="menu-list">
                <ul>
                    <li>
                        <a href="#prelucrarea-datelor-cu-caracter-personal" className={`parent ${tabActive === "Prelucrarea datelor cu caracter personal" ? "active" : ""}`} data-category-id="4043"
                            onClick={() => toggleTab("Prelucrarea datelor cu caracter personal")}>
                            Prelucrarea datelor cu caracter personal
                        </a>
                        <ul>
                            <li><a href="#prelucrarea-datelor-cu-caracter-personal/politici" className={`child ${innerTabActive === "Politici" ? "active" : ""}`} data-category-id="4048"
                                onClick={() => toggleInnerTab("Politici", "Prelucrarea datelor cu caracter personal")}>Politici</a></li>
                            <li><a href="#prelucrarea-datelor-cu-caracter-personal/exercitare-drepturi-gdpr" className={`child ${innerTabActive === "Exercitare drepturi GDPR" ? "active" : ""}`}
                                onClick={() => toggleInnerTab("Exercitare drepturi GDPR", "Prelucrarea datelor cu caracter personal")} data-category-id="4049">Exercitare drepturi GDPR</a></li>
                            <li><a href="#prelucrarea-datelor-cu-caracter-personal/informari-utile-privind-prelucrarea-datelor-cu-caracter-personal" className={`child ${innerTabActive === "Informari utile privind prelucrarea datelor cu caracter personal" ? "active" : ""}`}
                                onClick={() => toggleInnerTab("Informari utile privind prelucrarea datelor cu caracter personal", "Prelucrarea datelor cu caracter personal")} data-category-id="4050">Informari utile privind prelucrarea datelor cu caracter personal</a></li>
                        </ul>
                    </li>
                    <li>
                        <a href="#politici-si-proceduri" className={`parent ${tabActive === "Politici și proceduri" ? "active" : ""}`} data-category-id="4044" onClick={() => toggleTab("Politici și proceduri")}>
                            Politici și proceduri
                        </a>
                        <ul>
                            <li><a href="#politici-si-proceduri/politici" className={`child ${innerTabActive === "Politici" ? "active" : ""}`} data-category-id="4051" onClick={() => toggleInnerTab("Politici", "Politici și proceduri")}>Politici</a></li>
                            <li><a href="#politici-si-proceduri/proceduri" className={`child ${innerTabActive === "Proceduri" ? "active" : ""}`} data-category-id="4052" onClick={() => toggleInnerTab("Proceduri", "Politici și proceduri")}>Proceduri</a></li>
                        </ul>
                    </li>
                    <li>
                        <a href="#regulamente-campanii-de-marketing" className={`parent ${tabActive === "Regulamente campanii de marketing" ? "active" : ""}`} data-category-id="4045"
                            onClick={() => toggleTab("Regulamente campanii de marketing")}>
                            Regulamente campanii de marketing
                        </a>
                        <ul>
                            <li><a href="#regulamente-campanii-de-marketing/programe-de-recomandari-clienti-si-comercianti" className={`child ${innerTabActive === "Programe de recomandari clienti si comercianti" ? "active" : ""}`} data-category-id="4053"
                                onClick={() => toggleInnerTab("Programe de recomandari clienti si comercianti", "Regulamente campanii de marketing")}>Programe de recomandari clienti si comercianti</a></li>
                            <li><a href="#regulamente-campanii-de-marketing/campanii-active" className={`child ${innerTabActive === "Campanii active" ? "active" : ""}`} data-category-id="4054"
                                onClick={() => toggleInnerTab("Campanii active", "Regulamente campanii de marketing")}>Campanii active</a></li>
                            <li><a href="#regulamente-campanii-de-marketing/campanii-inactive" className={`child ${innerTabActive === "Campanii inactive" ? "active" : ""}`} data-category-id="4055"
                                onClick={() => toggleInnerTab("Campanii inactive", "Regulamente campanii de marketing")}>Campanii inactive</a></li>
                        </ul>
                    </li>
                    <li>
                        <a href="#documente-contractuale" className={`parent ${tabActive === "Documente contractuale" ? "active" : ""}`} data-category-id="4046" onClick={() => toggleTab("Documente contractuale")}>
                            Documente contractuale
                        </a>
                        <ul>
                            <li><a href="#documente-contractuale/termeni-si-conditii-utilizare-plaforme-edenred" className={`child ${innerTabActive === "Termeni si conditii utilizare plaforme Edenred" ? "active" : ""}`} data-category-id="4056"
                                onClick={() => toggleInnerTab("Termeni si conditii utilizare plaforme Edenred", "Documente contractuale")}>Termeni si conditii utilizare plaforme Edenred</a></li>
                            <li><a href="#documente-contractuale/angajatori" className={`parent ${innerTabActive === "Angajatori" || innerTabActive?.startsWith("Angajatori ") ? "active" : ""}`} data-category-id="4057"
                                onClick={() => toggleInnerTab("Angajatori", "Documente contractuale")}>Angajatori</a>
                                <ul>
                                    <li><a href="#documente-contractuale/angajatori/fise-specimen-produse-edenred" className={`child ${innerTabActive === "Fise specimen produse Edenred" ? "active" : ""}`} data-category-id="4058"
                                        onClick={() => toggleInnerTab("Fise specimen produse Edenred", "Documente contractuale")}>Fise specimen produse Edenred</a></li>
                                    <li><a href="#documente-contractuale/angajatori/informatii-conturi-bancare" className={`child ${innerTabActive === "Informatii conturi bancare" ? "active" : ""}`} data-category-id="4059"
                                        onClick={() => toggleInnerTab("Informatii conturi bancare", "Documente contractuale")}>Informatii conturi bancare</a></li>
                                </ul>
                            </li>
                            <li><a href="#documente-contractuale/comercianti" className={`child ${innerTabActive === "Comercianti" ? "active" : ""}`} data-category-id="4060"
                                onClick={() => toggleInnerTab("Comercianti", "Documente contractuale")}>Comercianti</a></li>
                            <li><a href="#documente-contractuale/beneficiari-produse-edenred" className={`child ${innerTabActive === "Beneficiari produse Edenred" ? "active" : ""}`} data-category-id="4061"
                                onClick={() => toggleInnerTab("Beneficiari produse Edenred", "Documente contractuale")}>Beneficiari produse Edenred</a></li>
                        </ul>
                    </li>
                    <li>
                        <a href="#legislatie" className={`parent ${tabActive === "Legislație" ? "active" : ""}`} data-category-id="4047" onClick={() => toggleTab("Legislație")}>
                            Legislație
                        </a>
                        <ul>
                            <li><a href="#legislatie/tichete-de-masa" className={`child ${innerTabActive === "Tichete de masa" ? "active" : ""}`} data-category-id="4062" onClick={() => toggleInnerTab("Tichete de masa", "Legislație")}>Tichete de masa</a></li>
                            <li><a href="#legislatie/tichete-cadou" className={`child ${innerTabActive === "Tichete cadou" ? "active" : ""}`} data-category-id="4063" onClick={() => toggleInnerTab("Tichete cadou", "Legislație")}>Tichete cadou</a></li>
                            <li><a href="#legislatie/tichete-culturale" className={`child ${innerTabActive === "Tichete culturale" ? "active" : ""}`} data-category-id="4064" onClick={() => toggleInnerTab("Tichete culturale", "Legislație")}>Tichete culturale</a></li>
                            <li><a href="#legislatie/tichete-de-cresa" className={`child ${innerTabActive === "Tichete de cresa" ? "active" : ""}`} data-category-id="4065" onClick={() => toggleInnerTab("Tichete de cresa", "Legislație")}>Tichete de cresa</a></li>
                            <li><a href="#legislatie/vouchere-de-vacanta" className={`child ${innerTabActive === "Vouchere de vacanta" ? "active" : ""}`} data-category-id="4066" onClick={() => toggleInnerTab("Vouchere de vacanta", "Legislație")}>Vouchere de vacanta</a></li>
                            <li><a href="#legislatie/tichete-sociale-pentru-gradinita" className={`child ${innerTabActive === "Tichete sociale pentru gradinita" ? "active" : ""}`} data-category-id="4067" onClick={() => toggleInnerTab("Tichete sociale pentru gradinita", "Legislație")}>Tichete sociale pentru gradinita</a></li>
                            <li><a href="#legislatie/tichete-sociale-pentru-mese-calde" className={`child ${innerTabActive === "Tichete sociale pentru mese calde" ? "active" : ""}`} data-category-id="4068" onClick={() => toggleInnerTab("Tichete sociale pentru mese calde", "Legislație")}>Tichete sociale pentru mese calde</a></li>
                            <li><a href="#legislatie/tichete-sociale-pentru-sprijin-educational" className={`child ${innerTabActive === "Tichete sociale pentru sprijin educational" ? "active" : ""}`} data-category-id="4069" onClick={() => toggleInnerTab("Tichete sociale pentru sprijin educational", "Legislație")}>Tichete sociale pentru sprijin educational</a></li>
                            <li><a href="#legislatie/tichete-de-masa-vaccinare" className={`child ${innerTabActive === "Tichete de masa vaccinare" ? "active" : ""}`} data-category-id="4070" onClick={() => toggleInnerTab("Tichete de masa vaccinare", "Legislație")}>Tichete de masa vaccinare</a></li>
                            <li><a href="#legislatie/tichete-de-masa-donatori-de-sange" className={`child ${innerTabActive === "Tichete de masa donatori de sange" ? "active" : ""}`} data-category-id="4071" onClick={() => toggleInnerTab("Tichete de masa donatori de sange", "Legislație")}>Tichete de masa donatori de sange</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </aside>
    );
}