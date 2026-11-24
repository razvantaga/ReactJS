import { useEffect, useState } from 'react';

const articles = [
    {
        title: 'Valoarea maximă a tichetului de masă devine 20,09 de lei pentru fiecare zi lucrată',
        date: '13.10.2021',
    },
    {
        title: 'Ordonanța militară nr. 10 din 27.04.2020',
        date: '31.03.2020',
    },
    {
        title: 'ORDONANȚA DE URGENTĂ nr. 49/2020',
        date: '31.03.2020',
    },
    {
        title: 'Modificări legislative privind voucherele de vacanță',
        date: '31.03.2020',
    },
    {
        title: 'Lorem ipsum dolor sit amet',
        date: '31.03.2020',
    },
];

const getVisibleArticleCount = () => {
    if (window.matchMedia('(min-width: 992px)').matches) {
        return 4;
    }

    if (window.matchMedia('(min-width: 576px)').matches) {
        return 2;
    }

    return 1;
};

const createSlides = (visibleArticleCount) => {
    const slides = [];

    for (let index = 0; index < articles.length; index += visibleArticleCount) {
        slides.push(articles.slice(index, index + visibleArticleCount));
    }

    return slides;
};

export default function Articles() {
    const [activeArticle, setActiveArticle] = useState(0);
    const [visibleArticleCount, setVisibleArticleCount] = useState(getVisibleArticleCount);
    const slides = createSlides(visibleArticleCount);

    useEffect(() => {
        const handleResize = () => {
            setVisibleArticleCount(getVisibleArticleCount());
            setActiveArticle(0);
        };

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const showPrevious = () => {
        setActiveArticle((current) => (current === 0 ? slides.length - 1 : current - 1));
    };

    const showNext = () => {
        setActiveArticle((current) => (current === slides.length - 1 ? 0 : current + 1));
    };

    return (
        <section className="articles">
            <div className="container container-legal">
                <div className="title">
                    <h2>Răsfoiește articolele din Blogul Edenred despre legislație și fiscalitate</h2>
                </div>
                <div className="content articles-carousel">
                    <div className="view view-endenred-legal-articles">
                        <div className="articles-slider">
                            <button className="articles-slider__arrow articles-slider__arrow--previous" type="button" onClick={showPrevious} aria-label="Articolul anterior">
                                &#8249;
                            </button>
                            <div className="articles-slider__viewport">
                                <div className="view-content" style={{ transform: `translateX(-${activeArticle * 100}%)` }}>
                                    {slides.map((slide, slideIndex) => (
                                        <div className="articles-slider__slide" key={slideIndex}>
                                            {slide.map((article) => (
                                                <article className="article-wrapper" key={article.title}>
                                                    <div className="thumbnail">
                                                        <a href="#" aria-label={`Citește: ${article.title}`}>
                                                            <img
                                                                src="/images/lp-legal/fold.jpg"
                                                                alt=""
                                                                width="285"
                                                                height="190"
                                                            />
                                                        </a>
                                                    </div>
                                                    <h3><a href="#">{article.title}</a></h3>
                                                    <p>{article.date}</p>
                                                </article>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <button className="articles-slider__arrow articles-slider__arrow--next" type="button" onClick={showNext} aria-label="Articolul următor">
                                &#8250;
                            </button>
                            <div className="articles-slider__dots" role="tablist" aria-label="Articole">
                                {slides.map((slide, index) => (
                                    <button
                                        className={index === activeArticle ? 'is-active' : ''}
                                        type="button"
                                        role="tab"
                                        aria-label={`Afișează pagina ${index + 1} de articole`}
                                        aria-selected={index === activeArticle}
                                        key={index}
                                        onClick={() => setActiveArticle(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
