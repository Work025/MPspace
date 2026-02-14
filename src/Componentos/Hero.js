import { useEffect } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import "../Styles/Hero.css";
import heroImg from "../Asstes/uersimg.jpg";

function Hero({ currentLang }) {

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: true,
        });
    }, []);

    return (
        <div className="hero" id="home">
            <div className="hero-text" data-aos="fade-up">
                <em>{currentLang.hero.role}</em>
                <h2>Otaxonov <span>Fozilxon</span></h2>
                <p>{currentLang.hero.description}</p>
                <button>{currentLang.hero.button}</button>
            </div>

            <div className="hero-img" data-aos="zoom-in">
                <img src={heroImg} alt="Hero" />
            </div>
        </div>
    );
}

export default Hero;