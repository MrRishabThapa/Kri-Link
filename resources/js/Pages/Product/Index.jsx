import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DynamicTable from "@/Components/dashboard/DynamicTable";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Index = ({ products }) => {
    const formattedUserData = products.map((item) => ({
        "id" : item.id,
        "name" : item.name,
        "quantity" : item.quantity,
        "base_price" : item.base_price,
        "status" : item.status,
    }));

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Dashboard" />
                <div><br /><br /></div>
                {/* datatable here */}
                <DynamicTable
                    headers={[
                        "Name",
                        "Quantity",
                        "Base Price",    
                        "Status",
                    ]}
                    data={formattedUserData}
                    editlink={'/product'}
                    handleDelete={(id) => {
                        console.log("Deleting item with ID:", id);
                    }}
                />
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Index;
