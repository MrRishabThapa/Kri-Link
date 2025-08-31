import React from 'react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, router, useForm } from '@inertiajs/react'
import DynamicForm from '@/Components/dashboard/DynamicForm'
import ErrorBoundary from '@/Layouts/ErrorBoundary'
import { toast } from 'react-toastify'

const Create = () => {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        leader: "",
        address: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/cooperative", {
            data,
            onSuccess: () =>{
                toast.success("Form submitted successfully!")
                router.visit("/dashboard")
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
                <Head title="Dashboard" />
                <div><br /><br /></div>
                <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Create User Details</h2>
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
                            name: "description",
                            label: "Description",
                            type: "textarea",
                            placeholder: "description",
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
                            placeholder: "Enter Address",
                            required: true,
                            layout: "horizontal",
                        }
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
}

export default Create
