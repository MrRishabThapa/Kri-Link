import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DynamicTable from "@/Components/dashboard/DynamicTable";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Index = ({ products }) => {
    const formattedUserData = products.map((item) => ({
        id: item.id,
        farmer: item.user.name,
        phone: item.user.phone,
        product: item.product_name,
        quantity: item.quantity,
        location: item.location,
    }));

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Dashboard" />
                {/* datatable here */}
                <div><br /><br /></div>
                <DynamicTable
                    headers={[
                        "Farmer",
                        "Product",
                        "Quantity",
                        "Location",
                    ]}
                    data={formattedUserData}
                    editlink={'/pick-up'}
                    handleDelete={(id) => {
                        console.log("Deleting item with ID:", id);
                    }}
                />
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Index;