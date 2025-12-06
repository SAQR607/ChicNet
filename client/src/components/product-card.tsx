import { Star, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="group h-full overflow-visible hover-elevate active-elevate-2 cursor-pointer transition-all duration-200" data-testid={`card-product-${product.id}`}>
        <CardContent className="p-0">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-t-md bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-product-${product.id}`}
            />
            {discount > 0 && (
              <Badge variant="secondary" className="absolute top-2 left-2" data-testid={`badge-discount-${product.id}`}>
                -{discount}%
              </Badge>
            )}
            {product.featured && (
              <Badge className="absolute top-2 right-2 bg-rose-gold text-rose-gold-foreground" data-testid={`badge-featured-${product.id}`}>
                Featured
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-2">
            {/* Brand */}
            <p className="text-xs text-muted-foreground uppercase tracking-wide" data-testid={`text-brand-${product.id}`}>
              {product.brand}
            </p>

            {/* Title */}
            <h3 className="font-medium text-sm line-clamp-2 leading-tight min-h-[2.5rem]" data-testid={`text-title-${product.id}`}>
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3.5 w-3.5 ${
                      star <= Math.round(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground" data-testid={`text-reviews-${product.id}`}>
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${product.id}`}>
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              variant="secondary"
              size="sm"
              className="w-full mt-2"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              data-testid={`button-add-to-cart-${product.id}`}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
