import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const count = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-blue-50 bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Left: Brand / Shop Link */}
        <Link
          to="/"
          className="flex items-center gap-2 font-italiana text-4xl tracking-tight"
        >
          Cotton Country
        </Link>

        {/* Right: Navigation Links */}
        <nav className="flex items-center gap-2">
          <Link to="/" className={buttonVariants({ variant: "link" })}>
            Products
          </Link>

          <Link
            to="/cart"
            className={buttonVariants({
              variant: "outline",
              className: "relative flex items-center gap-2",
            })}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            {count > 0 && (
              <Badge variant="default" className="ml-1 px-1.5 py-0.5 text-xs">
                {count}
              </Badge>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
