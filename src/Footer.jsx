/**
 * Footer Component
 * Contact information and social media links
 */
const Footer = () => {
    return (
        <footer className="site-footer" id="contact">
            <div className="site-footer-section">
                <h2 className="site-footer-heading">Registered Office:</h2>
                <address className="site-footer-address">
                    19, New Arjunnagar Colony <br />
                    Kalol, Gandhinagar <br />
                    Gujarat - 382372
                </address>
            </div>
            <div className="site-footer-section">
                <h2 className="site-footer-heading">R&D Office:</h2>
                <address className="site-footer-address">
                    Room no. 302, Research Park <br />
                    IIT Gandhinagar <br />
                    Palaj, Gandhinagar <br />
                    Gujarat - 382355
                </address>
            </div>
            <div className="site-footer-section">
                <h2 className="site-footer-heading">Email</h2>
                <div className="site-footer-email">
                    <a href="mailto:contact@aubhaphotonics.com" className="site-footer-link">
                        contact@aubhaphotonics.com
                    </a>
                    <a href="mailto:aubhaphotonics@gmail.com" className="site-footer-link">
                        aubhaphotonics@gmail.com
                    </a>
                </div>
                <div className="site-footer-social">
                    <a 
                        href="https://www.linkedin.com/in/aubha-photonics-33829636a" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="site-footer-social-link"
                        aria-label="LinkedIn"
                    >
                        <img src="/linkedin.png" alt="LinkedIn" className="site-footer-social-icon" />
                    </a>
                    <a 
                        href="http://www.youtube.com/@AuBhaPhotonics" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="site-footer-social-link"
                        aria-label="YouTube"
                    >
                        <img src="/youtube.png" alt="YouTube" className="site-footer-social-icon" />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer