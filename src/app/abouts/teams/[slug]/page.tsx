import {notFound} from "next/navigation";

export default async function  DetailProduct({
    params,
}:{
    params: {slug:string};
}) {
    const{slug} = await params;
    const  BASE_URL = process.env.NEXT_PUBLIC_API_URL;
    const singleProduct = await fetch(`${BASE_URL}/api/v1/products/${slug}`);
    if(!singleProduct.ok){
        notFound();
    }
    const product = await singleProduct.json();
    return(
        <div className="grid place-content-center h-screen">
            <h1 className="text-5xl font-bold">{product.title}</h1>
            <p className="text-2xl text-gray-500">{product.description}</p>
        </div>
    );
}