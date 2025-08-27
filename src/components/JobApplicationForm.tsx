'use client'

import { useState } from "react";

export default function JobApplicationForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        roles: "",
        skills: "",
        languages: "",
        industries: "",
        location: "",
        remoteOnly: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value
        });
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        console.log("Uploaded file:", file);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form Data:", formData);
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-10">
            <h1 className="text-3xl font-bold mb-4">Start Your Job Search</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileUpload} className="w-full" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="name" placeholder="Full Name" className="input" onChange={handleChange} />
                <input name="email" placeholder="Email" className="input" onChange={handleChange} />
                <input name="phone" placeholder="Phone" className="input" onChange={handleChange} />
                <input name="roles" placeholder="Preferred Roles (e.g., Frontend Dev)" className="input" onChange={handleChange} />
                <input name="skills" placeholder="Skills (comma-separated)" className="input" onChange={handleChange} />
                <input name="languages" placeholder="Languages" className="input" onChange={handleChange} />
                <input name="industries" placeholder="Industries of Interest" className="input" onChange={handleChange} />
                <input name="location" placeholder="Preferred Location" className="input" onChange={handleChange} />
            </div>

            <label className="flex items-center space-x-2">
                <input type="checkbox" name="remoteOnly" onChange={handleChange} />
                <span>Remote Only</span>
            </label>

            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-xl shadow hover:bg-blue-700">
                🔍 Start Job Search
            </button>
            </form>
        </div>
    );
}