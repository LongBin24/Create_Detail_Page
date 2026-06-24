import { productType } from "../../app/lib/product";

export default function ProductCardComponent({
    id,
    images,
    title,
    description,
}: productType) {
    return (
    <div className="bg-amber-100 m-5 p-5">

        <img src={images[0]} alt={title} width={300} height={200}/>
        <h2 className="text-lg">{id}</h2>
        <h2 className="text-2xl">{title}</h2>
        <p className="text-lg line-clamp-3">{description}</p>
    </div>
    );
}