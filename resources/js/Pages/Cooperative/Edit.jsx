import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm } from "@inertiajs/react";
import DynamicEditForm from "@/Components/dashboard/DynamicEditForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";
import { toast } from "react-toastify";

const Edit = ({ userData }) => {
    console.log(userData); // Debugging

    const { data, setData, put, processing, errors } = useForm({
        name: userData.name,
        description: userData.description,
        leader: userData.leader,
        address: userData.address,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/cooperative/' + userData.id, {
            onSuccess: () =>{
                toast.success("Form submitted successfully!");
                router.visit("/dashboard");
            },
            onError: (error) => console.error("Error:", error),
        });
    };

    const handleChange = (e) => {
        const { name, type, value, checked, files } = e.target;
        if (type === "checkbox") {
            setData(name, checked);
        } else if (type === "file") {
            setData(name, files[0]);
        } else {
            setData(name, value);
        }
    };

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Edit User" />
                <div><br /><br /></div>
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Edit Details</h2>
                    <DynamicEditForm
                        fields={[
                            {
                                name: "name",
                                label: "Name",
                                type: "text",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "description",
                                label: "Description",
                                type: "text",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "leader",
                                label: "Leader",
                                type: "select",
                                options: ["General", "VIP", "Premium"],
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "address",
                                label: "Address",
                                type: "text",
                                required: true,
                                layout: "horizontal",
                            },
                        ]}
                        onSubmit={handleSubmit}
                        formData={data}
                        onChange={handleChange}
                        errors={errors}
                        processing={processing}
                    />
                </div>
            </AuthenticatedLayout>
        </ErrorBoundary>
    );
};

export default Edit;
