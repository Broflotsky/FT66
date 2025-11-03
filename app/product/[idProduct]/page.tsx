import AddCartButton from "@/components/AddCartButton";
import { IProduct } from "@/interfaces/product.interface";
import { getProductById } from "@/services/products.services";
import Image from "next/image";
import { notFound } from "next/navigation";

interface ProductDetailProps {
  params: {
    idProduct: string;
  };
}

async function ProductDetailPage({ params }: ProductDetailProps) {
  const { idProduct } = await params;

  let product: IProduct;

  try {
    product = await getProductById(idProduct);
  } catch (error) {
    console.log(error);
    notFound();
  }

  return (
    <section className="py-8 bg-black md:py-16 antialiased">
      <div className="max-w-7xl px-4 mx-auto 2xl:px-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
          <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={500}
            />
          </div>

          <div className="mt-6 sm:mt-8 lg:mt-0">
            {/* NOMBRE PRODUCTO */}
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
              {product.name}
            </h1>
            <div className="mt-4 sm:items-center sm:gap-4 sm:flex">
              {/* PRECIO */}
              <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl dark:text-white">
                ${product.price}
              </p>
            </div>

            <AddCartButton product={product} />

            <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />

            <p className="mb-6 text-gray-500 dark:text-gray-400">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
