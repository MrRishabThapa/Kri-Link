import FrontendLayout from "@/Layouts/FrontendLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import UserDashboard from "./UserDashboard/UserDashboard";

const JoinCooperative = ({ cooperatives }) => {
    const user = usePage().props.auth.user;
    const { data, setData, post, reset } = useForm({
        cooperative_id: "",
        userId: user.id,
        address: "",
    });

    useEffect(() => {
        // Update address when cooperative is selected
        if (data.cooperative_id) {
            const selectedCoop = cooperatives.find(
                (coop) => coop.id == data.cooperative_id
            );
            setData((prev) => ({
                ...prev,
                address: selectedCoop ? selectedCoop.address : "",
            }));
        }
    }, [data.cooperative_id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form data:", data);
        post("/cooperative-user", {
            data,
            onSuccess: () => {
                toast.success("Form submitted successfully!");
            },
            onError: (error) => {
                console.log(error);
                toast.error("error occoured");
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
                                    Join Cooperative
                                </h1>
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                >
                                    {/* Cooperative Dropdown */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Select Cooperative
                                        </label>
                                        <select
                                            name="cooperative_id"
                                            value={data.cooperative_id}
                                            onChange={(e) => {
                                                setData(
                                                    "cooperative_id",
                                                    e.target.value
                                                );
                                            }}
                                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="">
                                                Choose a cooperative
                                            </option>
                                            {cooperatives.map((coop) => (
                                                <option
                                                    key={coop.id}
                                                    value={coop.id}
                                                >
                                                    {coop.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Cooperative Address Display */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Cooperative Address
                                        </label>
                                        <input
                                            type="text"
                                            value={data.address}
                                            disabled
                                            className="w-full px-3 py-2 border rounded-md bg-gray-100 cursor-not-allowed"
                                        />
                                    </div>

                                    {/* Disabled Username Input */}
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-2">
                                            Username
                                        </label>
                                        <input
                                            type="text"
                                            value={user.name}
                                            disabled
                                            className="w-full px-3 py-2 border rounded-md bg-gray-100 cursor-not-allowed"
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                                    >
                                        Join Cooperative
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

export default JoinCooperative;
