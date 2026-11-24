import Content from "./header/Content";
import Menu from "./header/Menu";
import TopNavbar from "./header/TopNavbar";

export default function Header() {
    return (
        <>
            <div className="scroll-top"></div>
            <div className="special-offers-bar">
                <div className="indicator indicator-mobile"><i className="fa fa-angle-left"></i></div>
                <div className="indicator indicator-desktop">
                    <p>OFERTE ȘI PARTENERIATE</p>
                </div>

                <Content />
            </div>

            <TopNavbar />
            <Menu />
        </>
    )
}