import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { toast } from 'react-toastify';
import UserDashboard from './UserDashboard/UserDashboard';

const FarmerProductForm = () => {
    const { auth } = usePage().props;
    const { data, setData, processing, errors, reset, post } = useForm({
        user_id: auth.user.id,
        product_name: "",
        quantity: "",
        location: "",
        latitude: "",
        longitude: "",
        allow_share_location: false,
        image: null, // New field for image
    });

    const [preview, setPreview] = useState(null);
    const [isGeolocating, setIsGeolocating] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("image", file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleGeolocation = async (checked) => {
        if (checked) {
            setIsGeolocating(true);
            try {
                const position = await new Promise((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(resolve, reject, {
                        enableHighAccuracy: true,
                        timeout: 10000,
                        maximumAge: 0,
                    });
                });

                const { latitude, longitude } = position.coords;
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
                );
                const locationData = await response.json();

                setData((prevData) => ({
                    ...prevData,
                    allow_share_location: true,
                    latitude: latitude.toString(),
                    longitude: longitude.toString(),
                    location: locationData.display_name || "",
                }));

                toast.success("Location retrieved successfully!");
            } catch (error) {
                toast.error(`Failed to get location: ${error.message}`);
                setData((prevData) => ({
                    ...prevData,
                    allow_share_location: false,
                }));
            } finally {
                setIsGeolocating(false);
            }
        } else {
            setData((prevData) => ({
                ...prevData,
                allow_share_location: false,
                latitude: "",
                longitude: "",
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            formData.append(key, value);
        });

        post("/farmer_product", {
            data: formData,
            preserveState: true,
            onSuccess: () => {
                toast.success("Product added successfully!");
                reset();
                setPreview(null);
            },
            onError: () => {
                toast.error("Error submitting form");
            },
        });
    };

    return (
        <div className="bg-gray-100">
            <Head>
                <title>Join Cooperative</title>
            </Head>
            <UserDashboard>
                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-6 text-gray-900">
                                <h1 className="text-2xl font-bold mb-4">
                                    Pickup Request
                                </h1>
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                    encType="multipart/form-data"
                                >
                                    {/* Product Name */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Product Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.product_name}
                                            onChange={(e) =>
                                                setData(
                                                    "product_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter product name"
                                            className={`w-full px-3 py-2 border rounded-md ${
                                                errors.product_name
                                                    ? "border-red-500"
                                                    : "focus:ring-2 focus:ring-blue-500"
                                            }`}
                                            required
                                        />
                                        {errors.product_name && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.product_name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Quantity */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Quantity (kg)/(Ltr) *
                                        </label>
                                        <input
                                            type="number"
                                            value={data.quantity}
                                            onChange={(e) =>
                                                setData(
                                                    "quantity",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter quantity in kg or ltr"
                                            className={`w-full px-3 py-2 border rounded-md ${
                                                errors.quantity
                                                    ? "border-red-500"
                                                    : "focus:ring-2 focus:ring-blue-500"
                                            }`}
                                            min="1"
                                            required
                                        />
                                        {errors.quantity && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.quantity}
                                            </p>
                                        )}
                                    </div>

                                    {/* Image Upload */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Product Image
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="w-full px-3 py-2 border rounded-md"
                                        />
                                        {preview && (
                                            <div className="mt-2">
                                                <img
                                                    src={preview}
                                                    alt="Preview"
                                                    className="w-full h-32 object-cover rounded-md"
                                                />
                                            </div>
                                        )}
                                        {errors.image && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.image}
                                            </p>
                                        )}
                                    </div>

                                    {/* Location */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Location *
                                        </label>
                                        <input
                                            type="text"
                                            value={data.location}
                                            onChange={(e) =>
                                                setData(
                                                    "location",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter your location"
                                            className={`w-full px-3 py-2 border rounded-md ${
                                                errors.location
                                                    ? "border-red-500"
                                                    : "focus:ring-2 focus:ring-blue-500"
                                            }`}
                                            required
                                        />
                                        {errors.location && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.location}
                                            </p>
                                        )}
                                    </div>

                                    {/* Geolocation Toggle */}
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={data.allow_share_location}
                                            onChange={(e) =>
                                                handleGeolocation(
                                                    e.target.checked
                                                )
                                            }
                                            disabled={isGeolocating}
                                            className="w-4 h-4 text-blue-600 border rounded focus:ring-blue-500"
                                        />
                                        <label className="ml-2 text-gray-700 text-sm font-medium">
                                            {isGeolocating
                                                ? "Fetching your location..."
                                                : "Share precise location coordinates"}
                                        </label>
                                    </div>
                                    {errors.latitude && (
                                        <p className="text-red-500">
                                            Need to share location
                                        </p>
                                    )}

                                    {/* Hidden Coordinates */}
                                    <input
                                        type="hidden"
                                        name="latitude"
                                        value={data.latitude}
                                    />
                                    <input
                                        type="hidden"
                                        name="longitude"
                                        value={data.longitude}
                                    />

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={processing || isGeolocating}
                                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {processing
                                            ? "Submitting..."
                                            : "Add Product"}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </UserDashboard>
        </div>
    );
};

export default FarmerProductForm;
