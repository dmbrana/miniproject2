import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ProductListPage() {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="font-bold text-2xl  tracking-tight mb-6">PRODUCTS</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <Card key={product.id} className="flex flex-col justify-between overflow-hidden rounded-none border-0 ring-0 shadow-none pt-0">
            <div>
              <Link to={`/product/${product.id}`} className="block aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </Link>

              <CardHeader className="pt-4">
                <CardTitle className="line-clamp-1">
                  <Link to={`/product/${product.id}`} className="hover:underline gap-2.5">
                    {product.name}
                  </Link>
                </CardTitle>
                <p className="text-lg font-semibold text-primary">
                  ₱{product.price.toLocaleString("en-PH", {minimumFractionDigits: 2,})}
                </p>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
              </CardContent>
            </div>

            <CardFooter className="flex gap-2">
              <Link
                to={`/product/${product.id}`}
                className={buttonVariants({ variant: "link", className: "flex-1" })}
              >
                View Details
              </Link>
              <Button className="flex-1" onClick={() => addItem(product)}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
