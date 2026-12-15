import type { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";


export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full rounded-md object-cover mb-2"
        />
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{product.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{product.description}</p>
        <p className="mt-3 text-xl font-bold">₱{product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => addItem(product)}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}


