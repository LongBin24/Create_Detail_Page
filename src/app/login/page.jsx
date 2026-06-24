"use client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const isLogging = true;
    
    const handleOnClick = () => {
        if(!isLogging) {
            throw new Error("Login failed");
        }else{
            router.push("/dashboard");
        }
    };

    return (
        <div className = "p-10"> 
        <button className="bg-blue-500 text-white px-4 py-2 rounded" 
                type = "button"
                onClick={handleOnClick} >Login</button>
                </div>
    );
}