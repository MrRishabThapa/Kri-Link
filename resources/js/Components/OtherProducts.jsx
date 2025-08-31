import React from 'react';
import Cards from './Cards';

const OtherProducts = ({ products }) => {
  return (
    <>
      <div className="mx-auto flex justify-center items-center">
        <p className="text-4xl my-4 font-semibold text-[#1A81FD]">Other Products</p>
      </div>

      <div className="font-[sans-serif] p-4 mx-auto lg:max-w-5xl max-w-2xl">
        {Array.isArray(products) && products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product, index) => (
              <Cards key={index} cardDetails={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 text-lg font-medium">
            No products found
          </div>
        )}
      </div>
    </>
  );
};

export default OtherProducts;
