/**
 * About Component
 * Company introduction and value proposition
 */
const About = () => {
    return (
        <section className="about-section">
            <div className="about-content">
                <img 
                    className="about-image" 
                    src="/main-picture.png" 
                    alt="AuBha Photonics" 
                />
                <h1 className="about-heading">
                    AuBha is Blend of <span className="about-highlight">Au</span>
                    (Gold) & Abha (Radiance, Π in Pali) <br className="about-break" />
                    Magic happens when Light interact with Gold Nanostructures <br className="about-break" />
                    Transforming Catalysis, Imaging & Sensing <br className="about-break" />
                    Customize your microscope as per your need
                </h1>
            </div>
            <div className="about-description">
                <p>
                    We provide state-of-the-art Gold Nanoparticles of various geometries & surface functionalization
                    which can boost your Catalytic & Sensing application <span className="about-plus">PLUS</span> Portable & Modular spectroscope & microscope
                    to support analysis.
                </p>
            </div>
        </section>
    )
}

export default About