import Image from "next/image";
import { IProduct } from "../interfaces/product.interface";

interface CardProps {
  product: IProduct;
}

function Card({ product }: CardProps) {
  return (
    <div key={product.name} className="h-[550px] w-[380px]">
      <Image
        src={product.image}
        alt={`Product image item ${product.name}`}
        width={380}
        height={400}
      />
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <span className="inset-0">{product.name}</span>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.description}</p>
        </div>
        <p className="text-sm font-medium text-gray-900">${product.price}</p>
      </div>
    </div>
  );
}

export default Card;
