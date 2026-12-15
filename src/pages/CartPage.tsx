import { Link } from "react-router";
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold">Your cart is empty.</h2>
        <p className="text-muted-foreground">Add some items to get started.</p>
        <Link to="/" className={buttonVariants()}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/" className={buttonVariants({ variant: "ghost", className: "mb-6" })}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
     </Link>


      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={item.product.id} className="flex items-start justify-between p-4">
              <div className="flex items-left gap-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="h-16 w-16 rounded-md object-cover"
                />
                <div>
                  <h3 className="font-semibold">{item.product.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ₱{item.product.price.toLocaleString("en-PH", {minimumFractionDigits: 2,})} each
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8"
                  onClick={() => removeItem(item.product.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Right: Order Summary */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₱{getTotalPrice().toLocaleString("en-PH", {minimumFractionDigits: 2,})}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₱{getTotalPrice().toLocaleString("en-PH", {minimumFractionDigits: 2,})}</span>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button variant="outline" className="w-full" onClick={clearCart}>
              Clear Cart
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
