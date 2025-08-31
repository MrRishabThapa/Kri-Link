import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DynamicTable from "@/Components/dashboard/DynamicTable";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Index = ({ bids }) => {
    console.log(bids);
    const formattedUserData = bids.map((user) => ({
        "id" : user.id,
        "buyer" : user.buyer.name,
        "product" : user.product.name,
        "status" : user.status
    }));

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Dashboard" />
                {/* datatable here */}
                <div><br /><br /></div>
                <DynamicTable
                    headers={[
                        "Buyer",
                        "Product",
                        "Status",
                    ]}
                    data={formattedUserData}
                    editlink={'/bid'}
                    handleDelete={(id) => {
                        console.log("Deleting item with ID:", id);
                    }}
                />
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Index;
