import { useState } from "react";
import AsideTabs from "./AsideTabs";

const documentsByTab = {
    "Prelucrarea datelor cu caracter personal": [
        { name: "Document sample1", href: "/docs/sample1.pdf", type: "pdf", size: "12.52 kb", action: "Vizualizează" },
        { name: "Doc Sample1", href: "/docs/sample1.doc", type: "html", action: "Click aici" },
    ],
    "Politici și proceduri": [
        { name: "Document sample2", href: "/docs/sample2.pdf", type: "pdf", size: "12.52 kb", action: "Vizualizează" },
        { name: "Document Sample2", href: "/docs/sample2.doc", type: "html", action: "Click aici" },
    ],
    "Regulamente campanii de marketing": [
        { name: "Document sample3", href: "/docs/sample3.pdf", type: "pdf", size: "12.52 kb", action: "Vizualizează" },
        { name: "Document Sample3", href: "/docs/sample3.doc", type: "html", action: "Click aici" },
    ],
};

function DocumentItem({ document }) {
    return (
        <div className={`docs__item docs__item--${document.type}`}>
            <div className="filename" data-filename={document.name}>
                <p>{document.name}</p>
            </div>
            <p className="size">{document.size}</p>
            <div className="action">
                <a href={document.href} target="_blank" rel="noopener noreferrer">{document.action}</a>
            </div>
        </div>
    );
}

export default function Documents() {
    const [tabActive, setTabActive] = useState(null);
    const [innerTabActive, setInnerTabActive] = useState(null);
    const [gridContainer, setGridContainer] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const normalizedSearchQuery = searchQuery.trim().toLowerCase();

    const searchResults = Object.entries(documentsByTab).reduce((results, [tab, documents]) => {
        const matchingDocuments = documents.filter((document) => document.name.toLowerCase().includes(normalizedSearchQuery));

        if (matchingDocuments.length > 0) {
            results.push({ tab, documents: matchingDocuments });
        }

        return results;
    }, []);

    return (
        <div className="container container-legal">
            <div className="documents">

                <div className="documents-inner">
                    <AsideTabs tabActive={tabActive} setTabActive={setTabActive} innerTabActive={innerTabActive} setInnerTabActive={setInnerTabActive} />

                    <div className="documents__list">
                        <div className="top-content">
                            <div className="form-wrapper">
                                <form autocomplete="off" id="legalPageSearchForm" onSubmit={(e) => e.preventDefault()}>
                                    <div className="form-group">
                                        <input type="text" autocomplete="off" className="form-control" name="documentName" id="documentName" title="Caută după denumire" placeholder="Caută după denumire" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                    </div>
                                    <div className="submit">
                                        <input type="submit" value="&nbsp;" />
                                    </div>
                                </form>
                            </div>
                            <div className="layout-wrapper">
                                <p>Afișează: <span className="type">listă</span></p>
                                <div className="radios">
                                    <div className="radio">
                                        <input type="radio" name="layoutView" id="listView" value="list" checked={`${gridContainer === "list" ? "checked" : ""}`} />
                                        <label for="listView"><img src="/images/lp-legal/list.png" alt="list" width="25" height="24" onClick={() => setGridContainer("list")} /></label>
                                    </div>
                                    <div className="radio">
                                        <input type="radio" name="layoutView" id="gridView" value="grid" checked={`${gridContainer === "grid" ? "checked" : ""}`} />
                                        <label for="gridView"><img src="/images/lp-legal/grid.png" alt="grid" width="25" height="26" onClick={() => setGridContainer("grid")} /></label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="files-content">
                            {normalizedSearchQuery ? (
                                searchResults.length > 0 ? searchResults.map(({ tab, documents }) => (
                                    <section className="search-results" key={tab}>
                                        <h2 className="category">{tab}</h2>
                                        <div className={`docs ${gridContainer === "list" ? "docs--list-view" : "docs--grid-view"}`}>
                                            {documents.map((document) => <DocumentItem document={document} key={document.href} />)}
                                        </div>
                                    </section>
                                )) : (
                                    <p className="no-results">Nu au fost gasite rezultate!</p>
                                )
                            ) : tabActive !== null && innerTabActive !== null ? (
                                <>
                                    <h2 className="category">{tabActive}</h2>

                                    <ul className="breadcrumb">
                                        <li>{innerTabActive}</li>
                                    </ul>

                                    <div className={`docs ? ${gridContainer === "list" ? "docs--list-view" : "docs--grid-view"}`}>
                                        {documentsByTab[tabActive] ? (
                                            documentsByTab[tabActive].map((document) => <DocumentItem document={document} key={document.href} />)
                                        ) : <p>Nici un document.</p>
                                        }
                                    </div>
                                </>
                            ) : (
                                <p className="no-results">
                                    Nu au fost gasite rezultate!
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}