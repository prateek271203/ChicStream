'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, categories, sizes } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { StyleSuggestions } from '@/components/ai/style-suggestions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [filters, setFilters] = useState({
    category: 'All',
    size: 'All',
    price: [0, 400],
  });
  const [sort, setSort] = useState('popularity');

  const handleFilterChange = (filterType: keyof Omit<typeof filters, 'color'>, value: string | number[]) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const categoryMatch = filters.category === 'All' || product.category === filters.category;
      const sizeMatch = filters.size === 'All' || product.sizes.includes(filters.size);
      const priceMatch = product.price >= filters.price[0] && product.price <= filters.price[1];
      return categoryMatch && sizeMatch && priceMatch;
    });

    return filtered.sort((a, b) => {
      switch (sort) {
        case 'popularity':
          return (b.popularity ?? 0) - (a.popularity ?? 0);
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        default:
          return 0;
      }
    });
  }, [filters, sort]);
  
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <>
      <section className="relative w-full h-[50vh] md:h-[70vh]">
        {heroImage && 
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        }
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline shadow-lg">Timeless Elegance, Modern Style</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl shadow-lg">Discover our curated collection of sophisticated apparel.</p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="products" className="container py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Category</Label>
                  <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Size</Label>
                  <RadioGroup value={filters.size} onValueChange={(value) => handleFilterChange('size', value)} className="flex flex-wrap gap-2 pt-2">
                    {sizes.map(s => (
                        <Label key={s} className="border rounded-md px-3 py-1.5 text-sm has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary cursor-pointer">
                            <RadioGroupItem value={s} id={`size-${s}`} className="sr-only"/>
                            {s}
                        </Label>
                    ))}
                  </RadioGroup>
                </div>
                <div>
                  <Label>Price Range</Label>
                  <Slider
                    min={0}
                    max={400}
                    step={10}
                    value={filters.price}
                    onValueChange={(value) => handleFilterChange('price', value)}
                    className="mt-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>${filters.price[0]}</span>
                    <span>${filters.price[1]}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
          
          <main className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold font-headline">All Products</h2>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Popularity</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAndSortedProducts.length > 0 ? (
                filteredAndSortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">No products match your filters.</p>
              )}
            </div>
          </main>
        </div>
      </section>

      <section id="style-suggestions" className="bg-secondary text-secondary-foreground py-16 md:py-24">
        <StyleSuggestions />
      </section>
    </>
  );
}
