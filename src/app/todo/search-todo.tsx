"use client"

import { Suspense, use, useState } from "react";
import { TodoType } from "../lib/todo"; 

export default function SearchTodo({
    todosPromise,
}: {
    todosPromise: Promise<TodoType[]>;

}) {
 
    const todos = use(todosPromise);
    // Handle search 
    const [search, setSearch] = useState("");
    const searchData = todos.filter((todo) => {
        return todo.title.toLowerCase().includes(search.toLowerCase());
    })
    return (
        <section>
            <input 
            onChange={(e)=>setSearch(e.target.value)}
            type="text"
            className="border"
            />
        <div className="space-y-4 p-5">
            {searchData.map((todo) => (
                // use todo.id or todo.title for Key (id better)
                <div key={todo.title} className="p-4 border rounded-lg shadow-sm">
                    <h2 className="font-bold text-lg">{todo.title}</h2>
                    <p className={todo.complete ? "text-green-600" : "text-red-600"}>
                    </p>
                </div>
            ))}
        </div>
        </section>
    );
}