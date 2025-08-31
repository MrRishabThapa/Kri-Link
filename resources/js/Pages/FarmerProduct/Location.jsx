import React from "react";
import Direction from "@/Components/dashboard/Direction";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import DynamicEditForm from "@/Components/dashboard/DynamicEditForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Location = ({ farmer }) => {
    const locations = [
        { lat: farmer.latitude, lng: farmer.longititude }, // Location 1
        { lat: farmer.latitude, lng: farmer.longititude }, // Location 1
        { lat: farmer.latitude, lng: farmer.longititude }, // Location 1
    ];

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Edit Bid" />
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h1>Directions</h1>
                    <Direction locations={locations} />
                </div>
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Location;
