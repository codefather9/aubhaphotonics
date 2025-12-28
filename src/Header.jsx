/**
 * Header Component
 * Main navigation header with company name and menu links
 */
const Header = () => {
    return (
        <header className="site-header">
            <h1 className="site-header-title">AuBha Photonics Pvt. Ltd.</h1>
            <img 
                className="site-header-logo" 
                src="/mini-logo.png" 
                alt="AuBha Photonics Logo" 
            />
            <nav className="site-header-nav">
                <a className="site-header-link" href="#product">Products</a>
                <a className="site-header-link" href="#our-team">About</a>
                <a className="site-header-link" href="#contact">Contact</a>
                <a className="site-header-link" href="#">Blog</a>
            </nav>
        </header>
    )
}

export default Header