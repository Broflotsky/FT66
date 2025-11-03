import Card from "@/components/Card";
import CardContainer from "@/components/CardContainer";
import { getAllProducts } from "@/services/products.services";

export default async function HomePage() {
  const allProducts = await getAllProducts();

  return (
    <div className="flex flex-col min-h-screen items-center bg-zinc-50 font-sans dark:bg-white">
      <div className="bg-black">
        <h1>E - Commerce de Iván para FT66</h1>
        <h3>Bienvenidos a mi proyecto</h3>
      </div>
      <CardContainer>
        {allProducts.map((product) => {
          return <Card key={product.name} product={product} />;
        })}
      </CardContainer>
    </div>
  );
}
