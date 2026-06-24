"use client" 

import useSWR from "swr"; 
import { UserType } from "../lib/user";

// Create delay function
function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Create fetcher 
const fetcher = async (url: string): Promise<UserType[]> => {
    await delay(300);
    const res = await fetch(url); 
    
    // Handle error
    if (!res.ok) {
        throw new Error("Failed to fetch user data!!");
    }
    return res.json();
};

export default function User() {
    const { data, error, isLoading } = useSWR<UserType[]>(
        "https://jsonplaceholder.typicode.com/users",
        fetcher
    );

// https://jsonplaceholder.typicode.com/users

    if (error) return <div>Response Error!!!</div>;
    if (isLoading) {
        return (
            <div className="grid place-content-center h-screen text-3xl text-red-400">
                Loading....
            </div>
        );
    }

    return (
        <div className=" grid grid-cols-5 gap-5 space-y-4 p-5">
            {data?.map((user) => (
                <div className=" px-5 py-3 bg-amber-600 text-white rounded-lg" key={user.id}>
                    <h2 className="font-bold text-xl">{user.name}</h2>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                </div>
            ))}
        </div>
    );
}