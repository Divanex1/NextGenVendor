import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { getData, postData } from '../Services/api';

function BulkUpload() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const vendor = JSON.parse(localStorage.getItem("vendor"))
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
            'application/msword', // .doc
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
            'application/vnd.ms-excel' // .xls
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            toast.error("Unsupported file type. Please upload PDF, DOC, DOCX, XLSX, or XLS.");
            return;
        }

        setFile(selectedFile);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error("Please select a file first.");
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await postData('/vendor/products/import-products', formData);
            toast.success(res);
            setFile(null);

        } catch (error) {
            console.error("Upload error:", error);
            toast.error("Error uploading file");
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            // const response = await getData('/vendor/products/export-products');
            const res = await fetch(
                'https://nextgenapi.divanex.in/api/v1/vendor/products/export-products',
                {
                    method: 'POST',        // or 'POST' if your API expects a body
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ vendor_id: vendor?._id })  // if POST
                }
            );

            if (!res.ok) throw new Error('Network error');

            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'products.xlsx';
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);

            toast.success('Products exported successfully');
            // console.log(res)

        } catch (error) {
            console.error("Export error:", error);
            toast.error("Export failed");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="d-flex align-items-center gap-2">
                <input
                    id='upload'
                    type="file"
                    accept=".pdf, .doc, .docx, .xlsx, .xls"
                    className="d-none"
                    onChange={handleFileChange}
                />
                <label className='main-btn' htmlFor="upload">
                    <i className="fa-solid fa-cloud-arrow-up"></i> Upload File
                </label>
                {file && (
                    <span className="text-success fw-bold">
                        {file.name}
                    </span>
                )}
                <button type="submit" className="main-btn success" disabled={loading}>
                    {loading ? 'Uploading...' : 'Submit'}
                </button>
                <a
                    onClick={handleExport} // or .pdf or .docx
                    // download
                    className="main-btn warning"
                >
                    <i className="fa-solid fa-download me-1"></i>Export
                </a>
            </div>
        </form>
    );
}

export default BulkUpload;
