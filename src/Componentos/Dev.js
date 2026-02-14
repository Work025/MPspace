import "../Styles/Div.css";

function Div({ currentLang }) {
    return (
        <section className="projects" id="projects">
            <h1 className="projects-title" data-aos="fade-up">
                {currentLang.projects.title}
            </h1>

            <div className="projects-grid">
                {currentLang.projects.items.map((project, index) => (
                    <a
                        key={index}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card"
                        data-aos="fade-up"
                        data-aos-delay={index * 100}
                    >
                        <h2>{project.name}</h2>
                        <p>{project.description}</p>
                        <span>{project.tech}</span>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Div;