import { useState } from "react"

/**
 * ProductCard Component
 * Displays a product with a 3D flip animation
 * Front: Product image
 * Back: Product details/text image
 */
const ProductCard = ({ productName, imageFront, imageBack }) => {
    const [isFlipped, setIsFlipped] = useState(false)

    const handleCardClick = () => {
        setIsFlipped(prev => !prev)
    }

    const handleMouseLeave = () => {
        // Reset flip state when mouse leaves (for desktop hover behavior)
        setIsFlipped(false)
    }

    return (
        <div className="product-card-wrapper">
            <h2 className="product-card-title">{productName}</h2>
            <div className="product-card-border">
                <div 
                    className={`product-card ${isFlipped ? 'is-flipped' : ''}`}
                    onClick={handleCardClick}
                    onMouseLeave={handleMouseLeave}
                    role="button"
                    tabIndex={0}
                    aria-label={`${productName} - Click to view details`}
                >
                    <div className="product-card-inner">
                    {/* Front side - Product image */}
                    <div className="product-card-face product-card-front">
                        <img 
                            src={imageFront} 
                            alt={`${productName} - Product image`}
                            className="product-card-image"
                            loading="lazy"
                        />
                    </div>
                    
                    {/* Back side - Product details/text */}
                    <div className="product-card-face product-card-back">
                        <img 
                            src={imageBack} 
                            alt={`${productName} - Product details`}
                            className="product-card-image"
                            loading="lazy"
                        />
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductCard

