"use client"
import { log } from "console";
import { useState } from "react";

export default function ButtonStaeComponent(){
    // hendle click
    // nomal variable
    let count = 0;
    function handleClick(){
        count = count +1;
        console.log("count with nomal variable ",count);
    }
    // Use state
    let [stateCount,setstateCount]= useState<number>(0);
    function statehandleClick(){
        stateCount +=1;
        setstateCount(stateCount);
    }
    return (
    <>
    <button className="bg-amber-200 px-2 py-2 m-5" onClick={handleClick}>Count:{stateCount}</button>;
    {/* Uset state to count number */}
    <button className="bg-amber-600 px-3 py-4 m-4" onClick={statehandleClick}>Count:{stateCount}</button>
    </>
    );
    }