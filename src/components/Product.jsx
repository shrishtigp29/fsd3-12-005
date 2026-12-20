
import React from 'react'

const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition duration-300">

      <img
        src={thumbnail}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {title}
        </h2>

        <p className="text-gray-600 text-sm mb-3">
          {description}
        </p>

        <div className="flex justify-between items-center mb-4">

          <span className="text-2xl font-bold text-green-600">
            ₹{price}
          </span>

          <span className="text-yellow-500 font-semibold">
            ⭐ {rating}
          </span>

        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>

      </div>
    </div>
  )
}

export default Product
