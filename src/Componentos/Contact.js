import "../Styles/Contact.css";

function Contact({ currentLang }) {
    return (
        <section className="contact" id="contact">
            <div className="contact-wrapper">

                <div className="contact-info">
                    <h1>{currentLang.contactSection.title}</h1>
                    <p>{currentLang.contactSection.description}</p>

                    <div className="info-item">
                        <strong>{currentLang.contactSection.email}</strong>
                        <a href="mailto:worknotivo@email.com">
                            worknotivo@email.com
                        </a>
                    </div>

                    <div className="info-item">
                        <strong>{currentLang.contactSection.phone}</strong>
                        <a href="tel:+998337117570">
                            +998 33 711 75 70
                        </a>
                    </div>

                    <div className="info-item">
                        <strong>{currentLang.contactSection.github}</strong>
                        <a
                            href="https://github.com/work025"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            github.com/work025
                        </a>
                    </div>
                </div>

                <form className="contact-form">
                    <input
                        type="text"
                        placeholder={currentLang.contactSection.namePlaceholder}
                    />
                    <input
                        type="email"
                        placeholder={currentLang.contactSection.emailPlaceholder}
                    />
                    <textarea
                        rows="5"
                        placeholder={currentLang.contactSection.messagePlaceholder}
                    ></textarea>
                    <button type="submit">
                        {currentLang.contactSection.button}
                    </button>
                </form>

            </div>
        </section>
    );
}

export default Contact;