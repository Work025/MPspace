import "../Styles/Header.css";
import languages from "../Data/Languages";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

function Header({ currentLang, setCurrentLang }) {

    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: true,
        });
    }, []);

    return (
        <header className="header" data-aos="fade-down">
            <div className="header-logo">
                <h2>MP Space</h2>
            </div>

            <nav className={`header-nav ${menuOpen ? "active" : ""}`}>
                <ul className="header-ul">
                    <li><a href="#hero">{currentLang.menu.hero}</a></li>
                    <li><a href="#about">{currentLang.menu.about}</a></li>
                    <li><a href="#skills">{currentLang.menu.skills}</a></li>
                    <li><a href="#contact">{currentLang.menu.contact}</a></li>
                </ul>

                <ul className="social-lang">
                    {languages.map((lang, index) => (
                        <li
                            key={lang.code}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <button
                                className={`lang-btn ${currentLang.code === lang.code ? "active" : ""
                                    }`}
                                onClick={() => setCurrentLang(lang)}
                            >
                                {lang.code}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div
                className={`burger ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </div>
        </header>
    );
}

export default Header;