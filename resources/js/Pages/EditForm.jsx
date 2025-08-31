import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import DynamicEditForm from "@/Components/dashboard/DynamicEditForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const EditForm = ({ userData }) => {
    console.log(userData); // Debugging

    const { data, setData, put, processing, errors } = useForm({
        firstName: userData.first_name,
        lastName: userData.last_name,
        phone: userData.phone,
        country: userData.country,
        email: userData.email,
        password: "",
        description: userData.description,
        gender: userData.gender,
        category: userData.category,
        profileImage: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("dashboard.update", userData.id), {
            onSuccess: () => console.log("Form updated successfully!"),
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
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Edit User Details</h2>
                    <DynamicEditForm
                        fields={[
                            { name: "firstName", label: "First Name", type: "text", required: true, layout: "vertical" },
                            { name: "lastName", label: "Last Name", type: "text", required: true, layout: "vertical" },
                            { name: "phone", label: "Phone No", type: "text", required: true, layout: "vertical" },
                            { name: "country", label: "Country", type: "text", required: true, layout: "vertical" },
                            { name: "email", label: "Email", type: "email", required: true, layout: "horizontal" },
                            { name: "password", label: "New Password", type: "password", placeholder: "Leave blank to keep unchanged", layout: "horizontal" },
                            { name: "description", label: "Description", type: "editor", required: true, layout: "horizontal" },
                            { name: "gender", label: "Gender", type: "radio", options: ["Male", "Female", "Other"], required: true, layout: "vertical" },
                            { name: "category", label: "Category", type: "select", options: ["General", "VIP", "Premium"], required: true, layout: "vertical" },
                            { name: "profile_image", label: "Upload Profile Image", type: "file", layout: "horizontal" },
                            { name: "terms", label: "Accept Terms", type: "checkbox", required: true, layout: "vertical" },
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

export default EditForm;
