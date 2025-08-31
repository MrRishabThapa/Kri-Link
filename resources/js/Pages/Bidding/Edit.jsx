import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import DynamicEditForm from "@/Components/dashboard/DynamicEditForm";
import ErrorBoundary from "@/Layouts/ErrorBoundary";

const Edit = ({ bid }) => {
    const { data, setData, put, processing, errors } = useForm({
        buyer_id: bid.buyer.name,
        product_id: bid.product.name,
        quantity: bid.quantity,
        bid_price: bid.bid_price,
        status: bid.status,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("bid.update", bid.id), {
            onSuccess: () => console.log("Bid updated successfully!"),
            onError: (error) => console.error("Error:", error),
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData(name, value);
    };

    return (
        <ErrorBoundary>
            <AuthenticatedLayout>
                <Head title="Edit Bid" />
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Edit Bid Details</h2>
                    <DynamicEditForm
                        fields={[
                            { name: "buyer_id", label: "Buyer ID", type: "text", required: true, layout: "vertical" },
                            { name: "product_id", label: "Product ID", type: "text", required: true, layout: "vertical" },
                            { name: "quantity", label: "Quantity", type: "text", required: true, layout: "vertical" },
                            { name: "bid_price", label: "Bid Price", type: "number", required: true, layout: "vertical" },
                            {
                                name: "status",
                                label: "Status",
                                type: "select",
                                options: ["pending", "accepted", "rejected"],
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

export default Edit;