import { Link } from '@inertiajs/react';
import React from 'react';

const Cards = ({ cardDetails }) => {
    return (
        <Link
            href={'/products/'+cardDetails?.id}
            className="bg-white border overflow-hidden rounded-2xl cursor-pointer hover:border-blue-600 transition-all relative"
        >
            <div className="bg-gray-50 overflow-hidden mx-auto rounded-b-2xl">
                <img
                    // src={cardDetails.image}
                    src={"/storage/"+cardDetails.image}
                    alt={cardDetails.title}
                    className="aspect-[281/218] w-full object-contain"
                />
            </div>
            <div className="p-4">
                <h3 className="text-sm sm:text-base font-bold text-gray-800">{cardDetails.title}</h3>
                <div className="flex items-center justify-between gap-2 mt-4">
                    <h4 className="text-sm sm:text-base text-gray-800 font-bold">
                        Base Price: Rs. {cardDetails.base_price}
                    </h4>
                </div>
            </div>
        </Link>
    );
};

export default Cards;
