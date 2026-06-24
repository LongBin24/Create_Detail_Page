
    "use client";
    import ProductCardComponent from "@/src/components/products/product-card";
    import { productType } from "../lib/product";
    import { useEffect, useState } from "react";
    import Link from "next/link";

    type productData = productType[];
    // Base url
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    export default function ProductPage(){
        const [products,setProduct] =useState<productData>([]);
        // UseEffect to fetch data from API
        useEffect(()=>{
            async function getData(){
                const response = await fetch(`${BASE_URL}/api/v1/products`); 
                const data = await response.json();
                setProduct(data);
            }
            getData();
        }, []); 
        console.log(products);
        
        return(
            <div className = "grid grid-cols-4 gap-2">
                {products?.map((product) =>(
                    <Link href={`/products/${product.id}`}​ key={product.id}>
                        <ProductCardComponent
                        key={product.id}
                        id={product.id}
                        images={product.images}
                        title={product.title}
                        description={product.description}
                    />
                    </Link>
                ))}
            </div>
        )
    }