import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DynamicTable from "@/Components/dashboard/DynamicTable";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Table = ({userData}) => {
    // for datatable
    const formattedUserData = userData.map((user) => ({
        "first name": user.first_name,
        "last name": user.last_name,
        "phone no": user.phone,
        country: user.country,
        email: user.email,
        gender: user.gender,
        category: user.category,
    }));

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Dashboard" />
                {/* datatable here */}
                <DynamicTable
                    headers={[
                        "First Name",
                        "Last Name",
                        "Phone No",
                        "Country",
                        "Email",
                        "Gender",
                        "Category",
                    ]}
                    data={formattedUserData}
                />
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Table;
