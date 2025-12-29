/**
 * SectionHeader Component
 * Displays a styled section title with yellow background
 */
const SectionHeader = ({ title }) => {
    return (
        <div className="section-header">
            <h2 className="section-header-text">{title.toUpperCase()}</h2>
        </div>
    )
}

export default SectionHeader