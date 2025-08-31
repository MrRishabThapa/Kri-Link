import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, useForm } from "@inertiajs/react";
import DynamicEditForm from "@/Components/dashboard/DynamicEditForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";
import { toast } from "react-toastify";

const EditForm = ({ product }) => {
    console.log(product); // Debugging: Log the product data

    const { data, setData, put, processing, errors } = useForm({
        name: product.name,
        quantity: product.quantity,
        base_price: product.base_price,
        description: product.description,
        sale_price: product.sale_price,
        image: product.image,
        status: product.status,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("product.update", product.id), {
            onSuccess: () => {
                toast.success("Product updated successfully!");
                router.visit("/dashboard");
            },
            onError: (error) => toast.error("Error:", error),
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
                <Head title="Edit Product" />
                <div><br /><br /></div>
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Edit Product Details</h2>
                    <DynamicEditForm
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

export default EditForm;