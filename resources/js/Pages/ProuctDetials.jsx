import OtherProducts from '@/Components/OtherProducts'
import FrontendLayout from '@/Layouts/FrontendLayout'
import { useForm } from '@inertiajs/react'
import React from 'react'
import { toast } from 'react-toastify'

const ProductDetails = ({product,otherProducts}) => {
  const {data, setData, post, processing, errors, reset } = useForm({
    product_id: product?.id,
    bid_price: "",
    quantity: "",  
  })
  console.log({otherProducts})
  function onsubmit(e){
    e.preventDefault()
    post('/place_bid',{
      data,
      onSuccess: () => {toast.success('Bid placed successfully!');reset()},
      onError: (error) => {toast.error("Error:", error);console.log(error)},

    })
  }
  return (
    <FrontendLayout>
      <div className="font-sans bg-white">
        <div className="p-4 lg:max-w-7xl max-w-4xl mx-auto">
          <div className="grid items-start grid-cols-1 lg:grid-cols-5 gap-12  p-6 rounded">
            <div className="lg:col-span-3 w-full lg:sticky top-0 text-center">
              <div className="px-4 py-10 rounded shadow-md relative">
                <img           src={"/storage/"+product.image} alt="Product" 
                     className="w-4/5 aspect-[251/171] rounded object-fill mx-auto" />
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
              
              <p className="text-sm text-gray-500 mt-2">{product.description}</p>

              <div className="flex flex-wrap gap-4 mt-6">
                <p className="text-gray-800 text-2xl font-bold">Base Price: {product.base_price}</p>
                {/* <p className="text-gray-500 text-base"><strike>$1500</strike> <span className="text-sm ml-1">Starting Price</span></p> */}
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Place Your Bid</h3>
                <form className="space-y-4" onSubmit={onsubmit} > 
                  <div className="flex flex-col gap-4 md:flex-row">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                      <input
                        type="number"
                        min="1"
                        value={data.quantity}
                        onChange={(e) => setData("quantity",e.target.value)}
                        placeholder="Enter quantity"
                        className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bid Price</label>
                      <input
                        type="number"
                        // min="1200"
                        value={data.bid_price}
                        onChange={(e) => setData("bid_price",e.target.value)}
                        placeholder="Enter your bid price"
                        className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <button 
                      type="submit"
                      className="w-full px-4 py-2.5 outline-none border border-green-600 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded"
                    >
                      Place Bid
                    </button>
                  </div>
                </form>
              </div>

              
            </div>
          </div>
        </div>
      </div>

      <OtherProducts products={otherProducts} />
    </FrontendLayout>
  )
}

export default ProductDetails