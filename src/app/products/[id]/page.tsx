import { productType } from "../../lib/product";

type Props = {
    params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
    const { id } = await params;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products/${id}`, {
        cache: "no-store" 
    });

    if (!res.ok) {
        return <div className="p-10 text-center text-red-500 text-2xl">Product not found!!!</div>;
    }

    const product: productType = await res.json();

    if (!product || !product.images || product.images.length === 0) {
        return (
            <div className="p-10">
                <h1 className="text-3xl font-bold">{product?.title || "Discription!"}</h1>
                <p className="text-gray-500">Product image not found!!</p>
            </div>
        );
    }

    return (
        <div className="p-10 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-5">{product.title}</h1> 
            
            <img 
                src={product.images[0]} 
                alt={product.title} 
                className="w-full rounded-xl shadow-lg mb-6"
            />
            
            <div className="bg-gray-100 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold mb-2">Product Details</h2>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
                <p className="text-blue-600 font-bold text-3xl mt-5">Price៖ ${product.price}</p>
            </div>
        </div>
    );
}