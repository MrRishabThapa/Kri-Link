import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import DynamicForm from "@/Components/dashboard/DynamicForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Create = () => {
    const { data, setData, post, processing, errors } = useForm({
        firstName: "",
        lastName: "",
        phone: "",
        country: "",
        email: "",
        password: "",
        description: "",
        gender: "",
        terms: false,
        category: "",
        profileImage: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("dashboard.submit"), {
            data,
            onSuccess: () => console.log("Form submitted successfully!"),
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
                <Head title="Dashboard" />
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        Create User Details
                    </h2>
                    <DynamicForm
                        fields={[
                            {
                                name: "firstName",
                                label: "First Name",
                                type: "text",
                                placeholder: "Enter first name",
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "lastName",
                                label: "Last Name",
                                type: "text",
                                placeholder: "Enter last name",
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "phone",
                                label: "Phone No",
                                type: "text",
                                placeholder: "Enter phone number",
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "country",
                                label: "Country",
                                type: "text",
                                placeholder: "Enter country",
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "email",
                                label: "Email",
                                type: "email",
                                placeholder: "Enter email",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "password",
                                label: "Password",
                                type: "password",
                                placeholder: "Enter password",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "description",
                                label: "Description",
                                type: "editor",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "gender",
                                label: "Gender",
                                type: "radio",
                                options: ["Male", "Female", "Other"],
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "category",
                                label: "Category",
                                type: "select",
                                options: ["General", "VIP", "Premium"],
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "profileImage",
                                label: "Upload Profile Image",
                                type: "file",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "terms",
                                label: "Accept Terms",
                                type: "checkbox",
                                required: true,
                                layout: "vertical",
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

export default Create;
