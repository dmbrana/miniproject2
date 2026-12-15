import { useParams, Link } from "react-router";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function ProductDetailPage() {
  const { id } = useParams();
  const addItem = useCartStore((s) => s.addItem);
  const item = PRODUCTS.find((p) => p.id === Number(id));

  if (!item) {
    return (
      <div className="container mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <p className="text-muted-foreground">
          The product you are looking for does not exist.
        </p>
        <Link to="/" className={buttonVariants()}>
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <Link
        to="/"
        className={buttonVariants({ variant: "ghost", className: "mb-6" })}
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
      </Link>

      <Card className="overflow-hidden">
        <CardContent className="p-6 grid gap-8 md:grid-cols-2 items-center">
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>
            <p className="text-2xl font-semibold text-primary">
              ₱{item.price.toLocaleString("en-PH", {minimumFractionDigits: 2,})}
            </p>
            <Separator />
            <p className="text-muted-foreground leading-relaxed">
              {item.description}
            </p>
            <Button
              size="lg"
              className="w-full sm:w-auto mt-4"
              onClick={() => addItem(item)}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
