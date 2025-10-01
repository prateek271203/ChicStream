'use client';

import Link from 'next/link';
import { useWishlist } from '@/context/wishlist-context';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function WishlistPage() {
  const { wishlistItems, wishlistCount } = useWishlist();

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8 font-headline">Your Wishlist</h1>
       {wishlistCount === 0 ? (
        <Card>
            <CardContent className="p-12 text-center">
                <p className="text-muted-foreground mb-4">Your wishlist is empty.</p>
                <Button asChild>
                    <Link href="/">Discover Items</Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
