import SectionHeader from "./SectionHeader"

/**
 * Testimonials Component
 * Customer testimonial display
 */
const Testimonials = () => {
    return (
        <section className="testimonials-section">
            <SectionHeader title="testimonials" />
            <div className="testimonial-card">
                <img 
                    className="testimonial-image" 
                    src="/sanjay.png" 
                    alt="Sanjay Paladiya" 
                />
                <blockquote className="testimonial-text">
                    "We have been looking for the best way to visualise rough stones, AuBha's suggestions & assembled device helped us see things at a
                    resolution not seen till now in any of the systems available in the market."
                    <br /><br />
                    <cite className="testimonial-author">
                        -- Sanjay Paladiya, R&amp;D, Shree Ramkrishna Exports Pvt. Ltd
                    </cite>
                </blockquote>
            </div>
        </section>
    )
}

export default Testimonials