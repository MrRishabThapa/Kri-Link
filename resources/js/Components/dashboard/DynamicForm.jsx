import React, { useEffect, useState } from "react";

const DynamicForm = ({
    fields,
    onSubmit,
    formData,
    onChange,
    errors,
    processing,
}) => {
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        if (formData.profileImage) {
            const fileReader = new FileReader();
            fileReader.onload = (e) => setImagePreview(e.target.result);
            fileReader.readAsDataURL(formData.profileImage);
        }
    }, [formData.profileImage]);

    return (
        <form
            className="font-[sans-serif] m-6 max-w-4xl mx-auto"
            onSubmit={onSubmit}
        >
            <div className="grid sm:grid-cols-2 gap-10">
                {fields.map((field, index) => (
                    <div key={index} className={getLayoutClass(field.layout)}>
                        {/* <label className="text-[13px] bg-white text-black absolute px-2 top-[-10px] left-[18px]">
                            {field.label}
                        </label> */}
                        <labe class="mb-2 text-sm text-black block">
                            {field.label}
                        </labe>
                        {field.type === "editor" ? (
                            <textarea
                                name={field.name}
                                value={formData[field.name] || ""}
                                onChange={onChange}
                                className="px-4 py-3 bg-white text-black w-full text-sm border-2 border-gray-100 focus:border-blue-500 rounded outline-none"
                                required={field.required}
                            />
                        ) : field.type === "select" ? (
                            <select
                                name={field.name}
                                value={formData[field.name]}
                                onChange={onChange}
                                className="px-4 py-3 bg-white text-black w-full text-sm border-2 border-gray-100 focus:border-blue-500 rounded outline-none"
                                required={field.required}
                            >
                                <option value="">Select an option</option>
                                {field.options.map((option, i) => (
                                    <option key={i} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        ) : field.type === "radio" ? (
                            <div className="flex gap-4">
                                {field.options.map((option, i) => (
                                    <label
                                        key={i}
                                        className="flex items-center space-x-2"
                                    >
                                        <input
                                            type="radio"
                                            name={field.name}
                                            value={option}
                                            checked={
                                                formData[field.name] === option
                                            }
                                            onChange={onChange}
                                            required={field.required}
                                        />
                                        <span>{option}</span>
                                    </label>
                                ))}
                            </div>
                        ) : field.type === "checkbox" ? (
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    name={field.name}
                                    checked={formData[field.name]}
                                    onChange={onChange}
                                    required={field.required}
                                />
                                <span>{field.label}</span>
                            </label>
                        ) : field.type === "file" ? (
                            <>
                                <input
                                    type="file"
                                    name={field.name}
                                    accept="image/*"
                                    onChange={onChange}
                                    className="px-4 py-3 bg-white text-black w-full text-sm border-2 border-gray-100 focus:border-blue-500 rounded outline-none"
                                    required={field.required}
                                />
                                {imagePreview && (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="mt-2 w-24 h-24 object-cover"
                                    />
                                )}
                            </>
                        ) : (
                            <input
                                type={field.type}
                                placeholder={field.placeholder || ""}
                                name={field.name}
                                value={formData[field.name] || ""}
                                onChange={onChange}
                                required={field.required}
                                className="px-4 py-3.5 bg-white text-black w-full text-sm border-2 border-gray-100 focus:border-blue-500 rounded outline-none"
                            />
                        )}

                        {errors[field.name] && (
                            <span className="text-red-500 text-sm mt-2">
                                {errors[field.name]}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            <button
                type="submit"
                className="mt-8 px-6 py-2.5 w-full text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-all"
                disabled={processing}
            >
                Submit
            </button>
        </form>
    );
};

const getLayoutClass = (layout) => {
    switch (layout) {
        case "vertical":
            return "relative flex flex-col";
        case "horizontal":
            return "relative flex flex-col sm:col-span-2";
        default:
            return "relative flex flex-col";
    }
};

export default DynamicForm;
