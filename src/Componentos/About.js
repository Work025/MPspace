import "../Styles/About.css";

function About({ currentLang }) {
    return (
        <section className="about" id="about">
            <div className="about-container">

                <div className="about-text" data-aos="fade-right">
                    <h1>{currentLang.about.title}</h1>

                    <p>{currentLang.about.description1}</p>
                    <p>{currentLang.about.description2}</p>

                    <div className="about-buttons">
                        <button>{currentLang.about.download}</button>
                        <button className="outline">
                            {currentLang.about.contact}
                        </button>
                    </div>
                </div>

                <div className="about-skills" data-aos="fade-left">
                    <h2>{currentLang.about.skillsTitle}</h2>
                    <ul>
                        <li>HTML5</li>
                        <li>CSS3 / SCSS</li>
                        <li>JavaScript (ES6+)</li>
                        <li>React JS</li>
                        <li>Responsive Design</li>
                        <li>Git & GitHub</li>
                    </ul>
                </div>

            </div>
        </section>
    );
}

export default About;