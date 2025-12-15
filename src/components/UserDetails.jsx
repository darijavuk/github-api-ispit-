import React from "react";


const UserDetails = ({ user, repos, onReset }) => {
    return (
    <div className="mt-6 space-y-4">
        <div className="flex items-center space-x-4">
            <img
                src={user.avatar_url}
                alt="GitHub avatar"
                className="w-20 h-20 rounded-full"
    />

            <div>
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p className="text-gray-600">{user.location}</p>
            </div>
        </div>

        <p>{user.bio}</p>


    <div>
        <h3 className="font-semibold mb-2">Repositories</h3>
                <ul className="list-disc list-inside">
                     {repos.map((repo) => (
                <li key={repo.id}>{repo.name}</li>
            ))}
        </ul>
    </div>


        <button
            onClick={onReset}
            className="mt-4 bg-gray-300 px-4 py-2 rounded"
            >
            Reset
        </button>
    </div>
    );
};


export default UserDetails;