// resources/js/Pages/Dashboard.jsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import MapComponent from "../Components/dashboard/MapComponent";
import Direction from "@/Components/dashboard/Direction";

export default function Dashboard({ auth }) {
    const locations = [
        { lat: 51.505, lng: -0.09, distance: 10 }, // Location 1
        { lat: 51.51, lng: -0.1, distance: 15 }, // Location 2
        { lat: 51.49, lng: -0.08, distance: 20 }, // Location 3
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h1 className="text-2xl font-bold mb-4">
                                Farmers Location
                            </h1>
                            <Direction locations={locations} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
