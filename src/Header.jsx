const Header = () => {
    return (
        <div className="flex justify-between items-center border-b-3 border-yellow-600">
            <h1 className="px-5 font-bold text-xl">AuBha Photonics Pvt. Ltd.</h1>
            <img className="h-9 w-9" src="/mini-logo.png" />
            <div>
                <a className="px-5" href="#product">Products</a>
                <a className="px-5" href="#our-team">About</a>
                <a className="px-5" href="#contact">Contact</a>
                <a className="px-5" href="#">Blog</a>
            </div>
        </div>
    )
}

export default Header