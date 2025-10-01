'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart } from 'lucide-react';
import { useWishlist } from '@/context/wishlist-context';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast({ description: `${product.name} removed from wishlist.` });
    } else {
      addToWishlist(product);
      toast({ description: `${product.name} added to wishlist.` });
    }
  };

  const handleAddToCart = () => {
    // For simplicity, add the first available size.
    // A real app would have a size selector modal here.
    const size = product.sizes[0];
    addToCart(product, size);
    toast({
      title: 'Added to cart!',
      description: `${product.name} (${size})`,
    });
  };

  const isWished = isInWishlist(product.id);

  return (
    <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl border-border/60">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/product/${product.id}`}>
            <Image
              src={product.images[0].url}
              alt={product.name}
              width={600}
              height={800}
              className="object-cover aspect-[3/4] w-full group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={product.images[0].hint}
            />
          </Link>
          {product.isNew && <Badge className="absolute top-3 left-3">New</Badge>}
          <Button
            size="icon"
            variant="secondary"
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 bg-background/60 hover:bg-background rounded-full transition-colors backdrop-blur-sm"
          >
            <Heart className={cn("h-5 w-5", isWished ? 'text-primary fill-current' : 'text-foreground')} />
            <span className="sr-only">Add to wishlist</span>
          </Button>
        </div>
        <div className="p-4 space-y-2 bg-card">
          <h3 className="text-base font-semibold truncate font-headline">
            <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
          </h3>
          <div className="flex justify-between items-center">
            <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
            <Button size="sm" onClick={handleAddToCart} variant="outline">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
