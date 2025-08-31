import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm } from "@inertiajs/react";
import DynamicForm from "@/Components/dashboard/DynamicForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";
import { toast } from "react-toastify";

const Create = () => {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        quantity: "",
        base_price: "",
        description: "",
        sale_price: "",
        image: null,
        status: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/product", {
            data,
            onSuccess: () => {
                toast.success("Form submitted successfully!");
                router.visit("/dashboard");
            },
            onError: (error) => toast.error("Error:", error),
            // onError: (error) => console.error("Error:", error),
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
                <div><br /><br /></div>
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        Create User Details
                    </h2>
                    <DynamicForm
                        fields={[
                            {
                                name: "name",
                                label: "Name",
                                type: "text",
                                placeholder: "Enter name",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "quantity",
                                label: "Quantity",
                                type: "number",
                                placeholder: "Enter Quantity",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "base_price",
                                label: "Base Price",
                                type: "text",
                                placeholder: "Enter Base Price",
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "sale_price",
                                label: "Sale Price",
                                type: "text",
                                placeholder: "Enter Sale Price",
                                required: true,
                                layout: "vertical",
                            },
                            {
                                name: "description",
                                label: "Description",
                                type: "editor",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "image",
                                label: "Upload Image",
                                type: "file",
                                required: true,
                                layout: "horizontal",
                            },
                            {
                                name: "status",
                                label: "Status",
                                type: "select",
                                options: ["available", "sold", "expired"],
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
