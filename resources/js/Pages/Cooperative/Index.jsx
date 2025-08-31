import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DynamicTable from "@/Components/dashboard/DynamicTable";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Index = ({ userData }) => {
    const formattedUserData = userData.map((user) => ({
        id: user.id,
        name: user.name,
        description: user.description,
        leader: user.leader_id,
        address: user.address,
    }));

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Dashboard" />
                {/* datatable here */}
                <div>
                    <br />
                    <br />
                </div>
                <DynamicTable
                    headers={["Name", "Description", "Leader", "Address"]}
                    data={formattedUserData}
                    editlink={"/cooperative"}
                    handleDelete={(id) => {
                        console.log("Deleting item with ID:", id);
                    }}
                />
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Index;
