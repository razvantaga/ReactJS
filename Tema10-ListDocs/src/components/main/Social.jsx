import { FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export default function Socials() {
    return (
        <div className="socials">
            <div className="container">
                <ul>
                    <li>
                        <a href="https://www.facebook.com/edenred.romania/" target="_blank" rel="noopener noreferrer">
                            <FaFacebookF aria-hidden="true" />
                        </a>
                    </li>

                    <li>
                        <a href="https://www.youtube.com/channel/UCV14YEIG0Y2hl0xq_a7GoJQ" target="_blank" rel="noopener noreferrer">
                            <FaYoutube aria-hidden="true" />
                        </a>
                    </li>

                    <li>
                        <a href="https://ro.linkedin.com/company/edenred-romania" target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn aria-hidden="true" />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
