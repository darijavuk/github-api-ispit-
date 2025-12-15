import React from "react";


const UserForm = ({ username, onChange, onSubmit, loading }) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit();
    };


return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <input
            type="text"
            value={username}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter GitHub username (e.g. facebook)"
            className="w-full border p-2 rounded"
        />


    <button
        type="submit"
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded"
            >
            {loading ? "Loading..." : "Search"}
            </button>
        </form>
    );
};


export default UserForm;