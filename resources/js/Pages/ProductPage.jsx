import Cards from '@/Components/Cards';
import FrontendLayout from '@/Layouts/FrontendLayout';
import { Head } from '@inertiajs/react';
import React from 'react';

const ProductPage = ({products}) => {

console.log({products})
  return (
    <FrontendLayout>
       <div className='mx-auto flex justify-center items-center'>

<p className='text-4xl my-4  font-semibold text-[#1A81FD]  '>Products</p>
</div>
       <Head >
                <title>Product</title>
                </Head>

      <div className="font-[sans-serif] p-4 mx-auto lg:max-w-5xl max-w-2xl">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {products.map((product, index) => (
            <Cards key={index} cardDetails={product} />
          ))}
        </div>
      </div>
    </FrontendLayout>
  );
};

export default ProductPage;
