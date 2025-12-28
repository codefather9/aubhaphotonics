/* ============================================
   OLD PRODUCT COMPONENT - PRESERVED FOR REFERENCE
   This file is kept for reference but not used in the new implementation
   ============================================ */

/*
import { useState } from "react"

const Product = ({ productName, imageFront, imageBack }) => {
    const [isFlipped, setIsFlipped] = useState(false)

    const handleFlip = () => {
        setIsFlipped(!isFlipped)
    }

    return (
        <div className="flex-col flex w-full sm:w-full md:w-1/2 lg:w-1/3 border-2 border-yellow-500 rounded-lg items-center justify-center p-3 mb-4 sm:mb-0">
            <h1 className="font-bold text-blue-200 text-sm sm:text-base md:text-lg text-center">{productName}</h1>
            <div 
                className={`product-card-container mt-3 w-full max-w-[300px] aspect-square relative overflow-hidden rounded-lg ${isFlipped ? 'flipped' : ''}`}
                onClick={handleFlip}
                onMouseLeave={() => setIsFlipped(false)}
            >
                <div className="product-card-front absolute w-full h-full inset-0">
                    <img className="w-full h-full object-contain" src={imageFront} alt={productName} />
                </div>
                <div className="product-card-back absolute w-full h-full inset-0">
                    <img className="w-full h-full object-contain" src={imageBack} alt={`${productName} details`} />
                </div>
            </div>
        </div>
    )
}

export default Product
*/

