import React, { useState } from "react";

const DynamicTable = ({ headers, data, editlink, handleDelete }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10;

    // Process headers to get valid keys
    const getHeaderKey = (header) => header.toLowerCase().replace(/\s+/g, "_");

    // Filter data based on search term
    const filteredData = data.filter((row) =>
        headers.some((header) => {
            const headerKey = getHeaderKey(header);
            const value = row[headerKey];
            return String(value || "")
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
        })
    );

    // Pagination Logic
    const indexOfLastRow = currentPage * rowsPerPage;
    const indexOfFirstRow = indexOfLastRow - rowsPerPage;
    const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);

    return (
        <div className="font-[sans-serif] overflow-x-auto p-4">
            {/* Search Input */}
            <input
                type="text"
                placeholder="Search..."
                className="mb-4 p-2 border border-gray-300 rounded"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* Table */}
            <table className="min-w-full bg-white border border-gray-300">
                <thead className="bg-gray-800 whitespace-nowrap">
                    <tr>
                        {headers.map((header, index) => (
                            <th
                                key={index}
                                className="p-4 text-left text-sm font-medium text-white"
                            >
                                {header}
                            </th>
                        ))}
                        <th className="p-4 text-left text-sm font-medium text-white">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="whitespace-nowrap">
                    {currentRows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="even:bg-blue-50 border-b">
                            {headers.map((header, colIndex) => {
                                const headerKey = getHeaderKey(header);
                                const value = row[headerKey];
                                const strValue = String(value || "");
                                const isImage = strValue.startsWith("http");

                                return (
                                    <td
                                        key={colIndex}
                                        className="p-4 text-sm text-black"
                                    >
                                        {isImage ? (
                                            <img
                                                src={value}
                                                alt="Image"
                                                className="w-10 h-10 rounded-full object-cover"
                                            />
                                        ) : value != null ? (
                                            value
                                        ) : (
                                            "-"
                                        )}
                                    </td>
                                );
                            })}
                            <td className="p-4">
                                <button className="mr-4" title="Edit">
                                    <a href={editlink + "/" + row.id  + "/edit"}>✏️</a>
                                </button>
                                <button className="mr-4" title="Delete" onClick={() => handleDelete(row.id)} >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination Controls */}
            <div className="flex justify-between mt-4">
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                >
                    ◀ Previous
                </button>
                <span className="px-4">
                    Page {currentPage} of {totalPages}
                </span>
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                >
                    Next ▶
                </button>
            </div>
        </div>
    );
};

export default DynamicTable;
