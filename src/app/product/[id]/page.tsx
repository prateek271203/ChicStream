'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/product-card';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const product = products.find(p => p.id === params.id);
  const [selectedSize, setSelectedSize] = useState<string | null>(product?.sizes[0] || null);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({ variant: 'destructive', description: 'Please select a size.' });
      return;
    }
    addToCart(product, selectedSize);
    toast({ title: 'Added to cart!', description: `${product.name} (${selectedSize})` });
  };
  
  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast({ description: `${product.name} removed from wishlist.` });
    } else {
      addToWishlist(product);
      toast({ description: `${product.name} added to wishlist.` });
    }
  };
  
  const isWished = isInWishlist(product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <Carousel className="w-full">
          <CarouselContent>
            {product.images.map((img, index) => (
              <CarouselItem key={index}>
                <Card className="overflow-hidden rounded-lg">
                    <Image
                      src={img.url}
                      alt={`${product.name} - view ${index + 1}`}
                      width={800}
                      height={1000}
                      className="object-cover w-full aspect-[4/5]"
                      data-ai-hint={img.hint}
                    />
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
          <div className="flex items-center gap-4">
            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn('h-5 w-5', i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground')} />
              ))}
              <span className="ml-1 text-sm text-muted-foreground">({product.reviews.length} reviews)</span>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          <Separator />
          
          <div>
            <Label className="text-base font-medium">Size</Label>
            <RadioGroup value={selectedSize ?? ""} onValueChange={setSelectedSize} className="flex flex-wrap gap-2 pt-2">
              {product.sizes.map(s => (
                <Label key={s} className="border rounded-md px-4 py-2 text-sm has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value={s} id={`size-${s}`} className="sr-only"/>
                  {s}
                </Label>
              ))}
            </RadioGroup>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button size="lg" onClick={handleAddToCart} className="flex-1 w-full sm:w-auto">
              <ShoppingCart className="mr-2 h-5 w-5"/>
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" onClick={handleWishlistToggle} className="w-full sm:w-auto">
              <Heart className={cn('mr-2 h-5 w-5', isWished ? 'text-primary fill-current' : 'text-foreground')} />
              Wishlist
            </Button>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Details</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Material: {product.material}</li>
              <li>Care: {product.care}</li>
              <li>Available Colors: {product.colors.join(', ')}</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <Card>
          <CardHeader>
            <CardTitle>Customer Reviews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {product.reviews.length > 0 ? product.reviews.map(review => (
              <div key={review.id} className="flex gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <Avatar>
                  <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold">{review.author}</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn('h-4 w-4', i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground')} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                </div>
              </div>
            )) : <p className="text-sm text-muted-foreground">No reviews yet.</p>}
          </CardContent>
        </Card>
      </div>

      {relatedProducts.length > 0 && (
         <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8 font-headline">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
