import SectionHeader from "./SectionHeader"

/**
 * Support Component
 * Displays partner/support organization logos
 */
const Support = () => {
    const partners = [
        { name: "IIT Gandhinagar IIEC", url: "https://iieciitgn.com/", image: "/iiec.png" },
        { name: "Biotech", url: "https://stbi.gujarat.gov.in/", image: "/biotech.png" },
        { name: "NPRL", url: "https://khatuask.wixsite.com/nprl", image: "/nprl.png" },
        { name: "DST NIDHI", url: "https://www.nidhi-prayas.org/#parentVerticalTab11", image: "/dst-nidhi.png" },
        { name: "GSBTM", url: "https://btm.gujarat.gov.in/", image: "/gsbtm.png" },
        { name: "NIPER-A CMD", url: "https://niperahm.ac.in/department/department-of-medical-devices/", image: "/niper.png" }
    ]

    return (
        <section className="support-section">
            <SectionHeader title="support" />
            <div className="support-grid">
                {partners.map((partner, index) => (
                    <a
                        key={index}
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="support-link"
                    >
                        <img 
                            className="support-logo" 
                            src={partner.image} 
                            alt={partner.name} 
                        />
                    </a>
                ))}
            </div>
        </section>
    )
}

export default Support